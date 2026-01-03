import { LightningElement, track } from 'lwc';

export default class GuidePage extends LightningElement {
    @track level2Options = [];
    @track level3Options = [];
    @track isLevel2Disabled = true;
    @track isLevel3Disabled = true;

    // 1단계(Type) -> 2단계(CS 유형) 매핑
    level2Data = {
        'Hardware': [
            { label: '설치 요청', value: 'HW_Installation_Request' },
            { label: '수리 요청', value: 'HW_Repair_Request' },
            { label: '교체 요청', value: 'HW_Replacement_Request' },
            { label: '수거 요청', value: 'HW_Retrieval_Request' }
        ],
        'Software': [
            { label: '초기 설정/로그인 관련', value: 'SW_Initial_Setup_Login' },
            { label: '결제/환불 기능 오류', value: 'SW_Payment_Refund_Error' },
            { label: '스마트플레이스/N주문 기능 오류', value: 'SW_SmartPlace_NOrder_Error' },
            { label: '시스템/기타 오류', value: 'SW_System_Other_Error' }
        ]
    };

    // 2단계(CS 유형) -> 3단계(CS 상세 유형) 매핑
    level3Data = {
        'SW_Initial_Setup_Login': [
            { label: '스마트플레이스 로그인 오류', value: 'SW_SmartPlace_Login_Error' },
            { label: '업체 연결/선택 불가', value: 'SW_Business_Connection_Error' },
            { label: '매장 정보 입력 오류', value: 'SW_Store_Info_Input_Error' },
            { label: '와이파이/인터넷 연결 문제', value: 'SW_WiFi_Internet_Connection_Issue' }
        ],
        'SW_Payment_Refund_Error': [
            { label: '카드/QR 결제 불가', value: 'SW_Card_QR_Payment_Error' },
            { label: '환불/취소 오류', value: 'SW_Refund_Cancel_Error' },
            { label: '네이버 쿠폰 사용 오류', value: 'SW_Naver_Coupon_Error' },
            { label: '현금영수증 오류', value: 'SW_Cash_Receipt_Error' }
        ],
        'SW_SmartPlace_NOrder_Error': [
            { label: 'N주문 설정/상품 오류', value: 'SW_NOrder_Setting_Product_Error' },
            { label: '키워드 리뷰/설정 오류', value: 'SW_Keyword_Review_Setting_Error' },
            { label: '결제 시점 설정 오류', value: 'SW_Payment_Timing_Setting_Error' },
            { label: 'POS/단말기 연동 오류', value: 'SW_POS_Terminal_Integration_Error' }
        ],
        'SW_System_Other_Error': [
            { label: '단말기 작동 오류/멈춤', value: 'SW_Terminal_Malfunction_Freeze' },
            { label: '앱 버전/업데이트 오류', value: 'SW_App_Version_Update_Error' },
            { label: '원격 지원 요청', value: 'SW_Remote_Support_Request' }
        ],
        'HW_Installation_Request': [{ label: '신규 설치 요청', value: 'HW_New_Installation_Request' }],
        'HW_Repair_Request': [{ label: '단말기 기능 불량 수리', value: 'HW_Terminal_Function_Defect_Repair' }],
        'HW_Replacement_Request': [{ label: '기기 불량으로 인한 교체', value: 'HW_Device_Defect_Replacement' }],
        'HW_Retrieval_Request': [{ label: '장비 수거 요청', value: 'HW_Equipment_Retrieval_Request' }]
    };

    handleLevel1Change(event) {
        const value = event.target.value;
        this.level3Options = [];
        this.isLevel3Disabled = true;
        
        if (value) {
            this.level2Options = this.level2Data[value] || [];
            this.isLevel2Disabled = false;
        } else {
            this.level2Options = [];
            this.isLevel2Disabled = true;
        }
    }

    handleLevel2Change(event) {
        const value = event.target.value;
        if (value) {
            this.level3Options = this.level3Data[value] || [];
            this.isLevel3Disabled = false;
        } else {
            this.level3Options = [];
            this.isLevel3Disabled = true;
        }
    }
}