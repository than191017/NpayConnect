public with sharing class CaseAddressController {
    
    @AuraEnabled(cacheable=true)
    public static String getAddress(Id caseId) {
        try {
            Case caseRecord = [
                SELECT Id, Merchant_Address_Formula__c 
                FROM Case 
                WHERE Id = :caseId 
                LIMIT 1
            ];
            
            return caseRecord.Merchant_Address_Formula__c;
            
        } catch (QueryException e) {
            throw new AuraHandledException('Case 레코드를 찾을 수 없습니다: ' + e.getMessage());
        } catch (Exception e) {
            throw new AuraHandledException('주소를 가져올 수 없습니다: ' + e.getMessage());
        }
    }
}