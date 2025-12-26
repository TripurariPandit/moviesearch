public with sharing class GetMovieDetail {
    @AuraEnabled
    public static String getMovieDetails(String movieId){
        try{
            string endPoint = 'https://www.omdbapi.com/?i=' + movieId + '&plot=full&apikey=5862206e';
            HttpResponse res = MovieUtility.movieHttpCallout(endPoint, 'GET');
            if(res.getStatusCode() == 200){
                return res.getBody();
            } else {
                System.debug('Error in HTTP Callout: ' + res.getStatusCode() + ' ' + res.getStatus());
                return null;
            }
        } catch (Exception e){
            System.debug('Error in Movie Search: ' + e.getMessage());
            return null;
        }
    }
}