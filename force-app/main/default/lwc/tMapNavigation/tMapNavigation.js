import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import FORM_FACTOR from '@salesforce/client/formFactor';
import getAddress from '@salesforce/apex/CaseAddressController.getAddress';

export default class TMapNavigation extends LightningElement {
    @api recordId; // Case Record ID (자동 전달)
    storeAddress;
    errorMessage;
    isLoading = true;

    get isMobileDevice() {
        return FORM_FACTOR === 'Small';
    }

    connectedCallback() {
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔍 컴포넌트 초기화');
        
        // recordId가 없으면 URL에서 추출 시도
        if (!this.recordId) {
            console.log('⚠️ recordId가 자동 전달되지 않음, URL에서 추출 시도...');
            this.recordId = this.getRecordIdFromUrl();
            console.log('URL에서 추출한 recordId:', this.recordId);
        } else {
            console.log('✅ recordId 자동 전달됨:', this.recordId);
        }
        
        console.log('FormFactor:', FORM_FACTOR);
        console.log('isMobileDevice:', this.isMobileDevice);
        
        this.loadAddress();
    }

    // URL에서 recordId 추출
    getRecordIdFromUrl() {
        const url = window.location.href;
        console.log('현재 URL:', url);
        
        // Experience Cloud URL 패턴: /Case/500xxxxx/view 또는 /s/case/500xxxxx
        const patterns = [
            /\/Case\/([a-zA-Z0-9]{15,18})/i,
            /\/case\/([a-zA-Z0-9]{15,18})/i,
            /\/([a-zA-Z0-9]{15,18})\/view/i
        ];
        
        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1]) {
                console.log('✅ recordId 추출 성공:', match[1]);
                return match[1];
            }
        }
        
        console.error('❌ URL에서 recordId를 찾을 수 없습니다');
        return null;
    }

    loadAddress() {
        if (!this.recordId) {
            console.error('❌ recordId가 없습니다!');
            this.errorMessage = 'Case ID를 찾을 수 없습니다.';
            this.isLoading = false;
            return;
        }

        console.log('🔄 Apex 호출 시작...');
        
        getAddress({ caseId: this.recordId })
            .then(result => {
                console.log('✅ Apex 응답 성공!');
                console.log('주소 데이터:', result);
                
                this.storeAddress = result;
                this.errorMessage = null;
                this.isLoading = false;
                
                console.log('💾 최종 저장된 주소:', this.storeAddress);
            })
            .catch(error => {
                console.error('❌ Apex 에러:', error);
                console.error('에러 메시지:', error.body?.message);
                
                this.errorMessage = error.body?.message || '주소를 불러올 수 없습니다.';
                this.storeAddress = null;
                this.isLoading = false;
            })
            .finally(() => {
                console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
            });
    }

    handleTmapNavigation() {
        console.log('🔘 버튼 클릭됨!');
        console.log('현재 storeAddress:', this.storeAddress);
        
        if (!this.storeAddress || this.storeAddress.trim() === '') {
            console.log('❌ 주소 없음');
            alert('주소가 없어 안내를 할 수 없습니다.');
            return;
        }
        
        const tmapUrl = `tmap://search?name=${encodeURIComponent(this.storeAddress)}`;
        console.log('🗺️ T맵 URL:', tmapUrl);
        
        const isMobile = /android|iphone|ipad|ipod/i.test(
            (navigator.userAgent || '').toLowerCase()
        );
        
        if (isMobile) {
            window.location.href = tmapUrl;
            
            setTimeout(() => {
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
                const storeUrl = isIOS 
                    ? 'https://apps.apple.com/kr/app/tmap/id431589174'
                    : 'https://play.google.com/store/apps/details?id=com.skt.tmap.ku';
                window.location.href = storeUrl;
            }, 1500);
        }
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}