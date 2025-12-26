public with sharing class MovieUtility {
    public static HttpResponse movieHttpCallout(String endPoint, String methodType) {
        HttpRequest req = new HttpRequest();
        req.setMethod(methodType);
        req.setEndpoint(endPoint);
        req.setHeader('Content-Type', 'application/json');
        Http http = new Http();
        HttpResponse res = http.send(req);
        return res; 
    }
}