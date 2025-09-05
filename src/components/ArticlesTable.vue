<template>
  <el-button plain @click="addDialogVisible = true" type="primary" style="margin-bottom: 10px">
    Add Article
  </el-button>
  <el-dialog v-model="addDialogVisible" title="Add new Article" width="500">
    <el-form :model="form">
      <el-form-item label="Article Title" :label-width="formLabelWidth">
        <el-input v-model="form.title" autocomplete="off" />
      </el-form-item>
      <el-form-item label="Article Body" :label-width="formLabelWidth">
        <el-input v-model="form.body" autocomplete="off" type="textarea" />
      </el-form-item>
    </el-form>
  <template #footer>
      <div class="dialog-footer">
        <el-button @click="addDialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="handleAdd(form)" >
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog v-model="updateDialogVisible" title="Update Article" width="500">
    <el-form :model="formUpdate">
      <el-form-item label="Article Title" :label-width="formLabelWidth">
        <el-input v-model="formUpdate.title" autocomplete="off" />
      </el-form-item>
      <el-form-item label="Article Body" :label-width="formLabelWidth">
        <el-input v-model="formUpdate.body" autocomplete="off" type="textarea" />
      </el-form-item>
    </el-form>
  <template #footer>
      <div class="dialog-footer">
        <el-button @click="updateDialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="handleUpdate(formUpdate); updateDialogVisible = false" >
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
  <el-table :data="paginatedFilteredArticles" style="width: 100%">
    <el-table-column label="Title" prop="title" />
    <el-table-column label="Body" prop="body" />
    <el-table-column align="right">
      <template #header>
        <el-input v-model="search" size="small" placeholder="Type to search" @change="handleSearch()" />
      </template>
      <template #default="scope">
        <el-button size="small" @click="updateDialogVisible = true; handleFormUpdate(scope.$index, scope.row, formUpdate)">
          Edit
        </el-button>
        <el-button
          size="small"
          type="danger"
          @click="handleDelete(scope.$index, scope.row)"
        >
          Delete
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-pagination 
    layout="prev, pager, next" 
    :total="articles.length"
    :current-page="currentPage"
    :page-size="itemsPerPage    "
    @current-change="handleCurrentChange" />
</template>

<script>
export default {
  name: "ArticlesTable",
  data() {
    return {    
      addDialogVisible: false,
      updateDialogVisible: false,
      form: {
        title: "",
        body: ""
      },
      formUpdate: {
        title: "",
        body: ""
      },
      formLabelWidth: "120px",
      search: "",
      itemsPerPage: 5,
      currentPage: 1
    };
  },
  created(){
    this.$store.dispatch('getArticles');
  },
  computed: {
    articles(){
      return this.$store.state.articles || [];
    },
    paginatedFilteredArticles() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.filteredArticles.slice(start, end);
    },
    filteredArticles() {
      if (!this.search) {
        return this.articles;
      }
      const searchLower = this.search.toLowerCase();
      return this.articles.filter(article =>
        article.title.toLowerCase().includes(searchLower) ||
        article.body.toLowerCase().includes(searchLower)
      );
    }
  },
  methods:{
    handleCurrentChange(page) {
      this.currentPage = page;
    },
    handleDelete(index, row){
      this.$store.dispatch('deleteArticle', row.id);
    },
    handleAdd(form){
      this.$store.dispatch('addArticle', {
        title: form.title,
        body: form.body
      });
      this.dialogVisible = false;
      this.form.title = '';
      this.form.body = '';
      this.addDialogVisible = false;
    },
    handleFormUpdate(index, row, formUpdate){
      this.updateDialogVisible = true;
      this.formUpdate.title = row.title;
      this.formUpdate.body = row.body;
      this.formUpdate.id = row.id;

        this.handleUpdate(formUpdate);
    },
    handleUpdate(formUpdate){
       this.$store.dispatch('updateArticle', formUpdate);
    },
  }
};   
</script>
