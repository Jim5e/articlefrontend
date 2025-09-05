import { createRouter, createWebHistory } from "vue-router";
import ArticlesTable from "../components/ArticlesTable.vue";

export default createRouter ({
    history: createWebHistory(),
   routes: [{
        path: "/",
        name: "Home",
        components: {
            default: ArticlesTable,
        },
    }
], 
});