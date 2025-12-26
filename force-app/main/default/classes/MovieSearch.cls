public with sharing class MovieSearch {
    @AuraEnabled(cacheable=true)
    public static string searchMovies(string selectedSearch, string selectedType, integer selectedPageNo) {
        try{
            string endPoint = 'https://www.omdbapi.com/?s=' + selectedSearch + '&type=' + selectedType + '&page=' + selectedPageNo + '&apikey=5862206e';
            HttpResponse res = MovieUtility.movieHttpCallout(endPoint, 'GET');
            System.debug('HTTP Callout Response: ' + res.getBody());
            if(res.getStatusCode() == 200) {
                return res.getBody();
            } else {
                System.debug('Error in HTTP Callout: ' + res.getStatusCode() + ' ' + res.getStatus());
                return null;
            }
        } catch(Exception e) {
            System.debug('Error in Movie Search: ' + e.getMessage());
            return null;
        }

    }
}