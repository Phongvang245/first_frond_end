<!-- src/modules/course/CourseCategory.vue -->
<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { message } from 'ant-design-vue';
import { CourseCategoryComposible } from './composible/index';
import router from '../../router';

// Define the Category interface
interface Category {
  id: number;
  name: string;
}

// Composable methods
const { fetchAll, deleteCatagory, updateItem } = CourseCategoryComposible();

// Columns for table
const columns = [
  {
    title: 'No',
    dataIndex: 'id',
    key: 'no',
  },
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Action',
    key: 'action',
  },
];

// State for table data
const data = reactive<{ categories: Category[] }>({
  categories: [],
});

// Fetch data
const loadData = async () => {
  try {
    const response = await fetchAll();
    data.categories = response;
  } catch (error: any) {
    console.error('Error fetching categories:', error);
    message.error(error.message || 'Failed to fetch categories');
  }
};

// Delete category
const onDelete = async (id: number) => {
  try {
    await deleteCatagory(id);
    message.success('Category deleted successfully');
    await loadData();
  } catch (error: any) {
    console.error('Error deleting category:', error);
    message.error(error.message || 'Failed to delete category');
  }
};

// Navigate to edit page (if needed)
const Edit = (record: Category) => {
  router.push({
    name: 'edit-category',
    params: { id: record.id },
    query: { name: record.name },
  });
};

// Modal state and form
const open = ref(false);
const formState = reactive<Category>({
  id: 0,
  name: '',
});

// Submit modal form
const handleOk = async () => {
  try {
    await updateItem(formState);
    open.value = false;
    await loadData();
    message.success('Category updated successfully');
  } catch (error: any) {
    console.error('Error updating category:', error);
    message.error(error.message || 'Failed to update category');
  }
};

// Open modal with selected item
const openModalEdit = (record: Category) => {
  formState.id = record.id;
  formState.name = record.name;
  open.value = true;
};

// Load on mount
onMounted(loadData);
</script>

<template>
  <div>
    <a-table :dataSource="data.categories" :columns="columns" :rowKey="(record: Category) => record.id">
      <template #bodyCell="{ column, record, index }">
        <template v-if="column.key === 'no'">
          {{ index + 1 }}
        </template>
        <template v-else-if="column.key === 'action'">
          <span>
            <a @click="openModalEdit(record)">Edit</a>
            <a-divider type="vertical" />
            <a-popconfirm
              title="Are you sure you want to delete this category?"
              @confirm="onDelete(record.id)"
            >
              <a style="color: red">Delete</a>
            </a-popconfirm>
          </span>
        </template>
      </template>
    </a-table>

    <!-- Modal for Editing -->
    <a-modal v-model:open="open" title="Update Category" @ok="handleOk">
      <a-input v-model:value="formState.name" placeholder="Category Name" />
    </a-modal>
  </div>
</template>

<style lang="scss" scoped></style>
