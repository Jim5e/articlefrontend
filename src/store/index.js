import {createStore} from 'vuex';
import axios from 'axios';

export default createStore({
    state: {
        articles: null,
    },
    mutations: {
        updateArticles(state, articles){
            state.articles = articles;
        }
    },
    actions:{
        getArticles({commit}){
            axios.get('/api/Articles')
            .then((response) => commit('updateArticles', response.data))
            .catch(error => console.error('Error fetching articles:', error));
          },
        getArticle(id){
            return axios.get(`/api/Articles/${id}`)
            .then(response => response.data)
            .catch(error => {
                console.error(`Error fetching article with id ${id}:`, error);
                throw error;
            });
          },
        deleteArticle({dispatch}, id){
            return axios.delete(`/api/Articles/${id}`)
            .then(() => {
                dispatch('getArticles');
            })
            .catch(error => {
                console.error(`Error deleting article with id ${id}:`, error);
                throw error;
            });
          },
        addArticle({dispatch}, article){
            return axios.post('/api/Articles', article)
            .then(() => {
                dispatch('getArticles');
            })
            .catch(error => {
                console.error('Error adding article:', error);
                throw error;
            });
        },
        updateArticle({dispatch}, article){
            return axios.put(`/api/Articles/${article.id}`, article)
            .then(() => {
                dispatch('getArticles');
            })
            .catch(error => {
                console.error(`Error updating article with id ${article.id}:`, error);
                throw error;
            });
        }
    }
});