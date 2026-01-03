import { LightningElement, track, api } from 'lwc';

export default class CsInquiryPicker extends LightningElement {
    @track categoryValue = '';
    @track typeValue = '';
    @track description = '';
    
    @api outputCategory;
    @api outputType;
    @api outputDescription;

    categoryData = {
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

    get categoryOptions() {
        return [
            { label: '하드웨어', value: 'Hardware' },
            { label: '소프트웨어', value: 'Software' }
        ];
    }

    get isSubCategoryVisible() { return this.categoryValue !== ''; }
    get typeOptions() { return this.categoryData[this.categoryValue] || []; }

    handleCategoryChange(event) {
        this.categoryValue = event.detail.value;
        this.outputCategory = this.categoryValue;
        this.typeValue = '';
    }

    handleTypeChange(event) {
        this.typeValue = event.detail.value;
        this.outputType = this.typeValue;
    }

    handleDescriptionChange(event) {
        this.description = event.detail.value;
        this.outputDescription = this.description;
    }
}