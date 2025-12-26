import { LightningElement, wire, track } from 'lwc';
const DELAY = 300;
import { publish, MessageContext } from 'lightning/messageService';
import MOVIE_CHANNEL from '@salesforce/messageChannel/movieChannel__c';
import searchMovies from '@salesforce/apex/MovieSearch.searchMovies';
export default class MovieSearch extends LightningElement {
    selectedType = '';
    selectedSearch = '';
    loaded = false;
    selectedPageNo = '1';
    delayTimeout;
    @track searchResult = [];
    selectedMovie = '';

    get typeOption() {
        return [
            { label: 'None', value: '' },
            { label: 'Movie', value: 'movie' },
            { label: 'Series', value: 'series' },
            { label: 'Episode', value: 'episode' },
        ];
    }

    @wire(MessageContext)
    messageContext;

    async searchMovie(){
        try{
            const data =  await searchMovies({selectedSearch: this.selectedSearch, selectedType: this.selectedType, selectedPageNo: this.selectedPageNo});
            const data1 = JSON.parse(data);
            this.searchResult = await data1?.Search;
        } catch(error){
            console.error('Error in fetching movie list', error);
        }
    }

    handleChange(event) {
        this.loaded = true;
        const field = event.target.dataset.id;
        this[field] = event.target.value;
        clearTimeout (this.delayTimeout);
        this.delayTimeout = setTimeout(()=>{
            this.searchMovie();
        }, DELAY);
    }

    get displaySearchResult(){
        return this.searchResult?.length>0 ? true : false
    }

    movieSelectedHandler(event){
        console.log(this.selectedMovie);
        this.selectedMovie = event.detail;
        const payload = { movieId: this.selectedMovie };
        publish(this.messageContext, MOVIE_CHANNEL, payload);
    }
}