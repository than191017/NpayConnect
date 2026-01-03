import { LightningElement, track, api } from 'lwc';

export default class CsInquiryWizard extends LightningElement {
    @track currentStep = '1';
    @track selectedType = '';     // 1st: Hardware / Software
    @track selectedCategory = ''; // 2nd: Category API Name
    @track description = '';

    @api outputType;     
    @api outputCategory; 
    @api outputDescription;

    categoryData = {
        'Hardware': [
            { label: '설치 요청', value: 'HW_Installation_Request' },
            { label: '수리 요청', value: 'HW_Repair_Request' }
        ],
        'Software': [
            { label: '로그인 오류', value: 'SW_Login_Error' },
            { label: '결제 오류', value: 'SW_Payment_Error' }
        ]
    };

    get isStep1() { return this.currentStep === '1'; }
    get isStep2() { return this.currentStep === '2'; }
    get isStep3() { return this.currentStep === '3'; }
    get typeOptions() { return this.categoryData[this.selectedType] || []; }

    selectHardware() { this.selectedType = 'Hardware'; this.outputType = 'Hardware'; this.currentStep = '2'; }
    selectSoftware() { this.selectedType = 'Software'; this.outputType = 'Software'; this.currentStep = '2'; }

    handleCategoryChange(event) {
        this.selectedCategory = event.detail.value;
        this.outputCategory = this.selectedCategory;
    }

    handleDescriptionChange(event) {
        this.description = event.detail.value;
        this.outputDescription = this.description;
    }

    goNext() {
        if (this.currentStep === '2') this.currentStep = '3';
        else if (this.currentStep === '3') {
            this.dispatchEvent(new CustomEvent('next')); // Flow의 다음 요소로 이동
        }
    }
    goBack() { if (this.currentStep === '2') this.currentStep = '1'; else if (this.currentStep === '3') this.currentStep = '2'; }
}