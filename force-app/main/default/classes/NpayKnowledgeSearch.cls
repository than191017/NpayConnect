public with sharing class NpayKnowledgeSearch {
    
    @InvocableMethod(label='Get FAQ by Data Category' description='데이터 카테고리를 기반으로 관련 FAQ를 검색합니다.')
    public static List<List<Knowledge__kav>> getKnowledgeByDataCategory(List<String> categoryApiNames) {
        // 결과를 담을 이중 리스트 생성
        List<List<Knowledge__kav>> resultList = new List<List<Knowledge__kav>>();
        
        if (categoryApiNames == null || categoryApiNames.isEmpty()) return resultList;
        
        String selectedCategory = categoryApiNames[0];
        
        // SOSL 쿼리 (기존과 동일)
        String soslQuery = 'FIND {* } RETURNING Knowledge__kav(Id, Title, Answer__c, Summary ' +
                           'WHERE PublishStatus = \'Online\' AND Language = \'ko\') ' +
                           'WITH DATA CATEGORY CS_Type__c AT ' + selectedCategory + '__c';
        
        List<List<SObject>> searchList = Search.query(soslQuery);
        List<Knowledge__kav> articles = (List<Knowledge__kav>)searchList[0];
        
        // Flow가 인식할 수 있도록 리스트에 담아서 반환
        resultList.add(articles);
        return resultList;
    }
}