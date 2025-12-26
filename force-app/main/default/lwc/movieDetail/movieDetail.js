import { LightningElement, wire } from 'lwc';
import {subscribe, unsubscribe, APPLICATION_SCOPE, MessageContext} from 'lightning/messageService';
import MOVIE_CHANNEL from '@salesforce/messageChannel/movieChannel__c';
import getMovieDetails from '@salesforce/apex/GetMovieDetail.getMovieDetails';

export default class MovieDetail extends LightningElement {
    subscription = null;
    MovieDetail = {};
    loadComponent;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToMessageChannel();
    }

    disconnectedCallback() {
        this.unsubscribeToMessageChannel();
    }

    subscribeToMessageChannel() {
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                MOVIE_CHANNEL,
                (message) => this.handleMessage(message),
                { scope: APPLICATION_SCOPE }
            );
        }
    }

    handleMessage(message) {
        this.movieDetails(message.movieId);
    }

    async movieDetails(movieId){
        try{
            const data = await getMovieDetails({movieId: movieId});
            const data1 = JSON.parse(data);
            this.loadComponent = true;
            this.MovieDetail = data1;
        } catch(error){
            console.error('Error in fetching movie detail', error);
        }
    }

    unsubscribeToMessageChannel() {
        unsubscribe(this.subscription);
        this.subscription = null;
    }
}