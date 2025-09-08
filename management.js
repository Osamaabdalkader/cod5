// management.js
document.addEventListener('DOMContentLoaded', function() {
    // تطبيق الفلاتر
    const applyFiltersBtn = document.getElementById('apply-filters');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const exportBtn = document.getElementById('export-btn');
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetFilters);
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportData);
    }
    
    // إضافة أحداث لأزرار الترتيب
    const sortButtons = document.querySelectorAll('.sort-btn');
    sortButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const sortBy = this.dataset.sort;
            toggleSortOrder(this, sortBy);
        });
    });
    
    // إضافة أحداث للتبديل بين الصفحات
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const pageSizeSelect = document.getElementById('page-size');
    
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', goToPrevPage);
    }
    
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', goToNextPage);
    }
    
    if (pageSizeSelect) {
        pageSizeSelect.addEventListener('change', changePageSize);
    }
});

let currentSort = {
    field: 'joinDate',
    direction: 'desc'
};

let currentPage = 1;
let pageSize = 10;
let allMembersData = [];

function applyFilters() {
    const levelFilter = document.getElementById('level-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    const searchText = document.getElementById('search-input').value.toLowerCase();
    
    console.log('Applying filters:', { levelFilter, statusFilter, dateFrom, dateTo, searchText });
    
    // هنا سيتم تطبيق الفلاتر على البيانات
    // في التطبيق الكامل، سيتم تنفيذ هذا المنطق بعد تحميل البيانات
    filterMembers(levelFilter, statusFilter, dateFrom, dateTo, searchText);
}

function filterMembers(level, status, fromDate, toDate, searchText) {
    // هذا دالة وهمية للتصفية، في التطبيق الحقيقي سيتم تطبيقها على البيانات
    console.log('Filtering members with:', { level, status, fromDate, toDate, searchText });
    alert('سيتم تطبيق الفلاتر في النسخة الكاملة من التطبيق');
}

function resetFilters() {
    document.getElementById('level-filter').value = '';
    document.getElementById('status-filter').value = '';
    document.getElementById('date-from').value = '';
    document.getElementById('date-to').value = '';
    document.getElementById('search-input').value = '';
    
    // إعادة تحميل البيانات بدون فلاتر
    if (window.app && typeof window.app.loadManagementData === 'function') {
        window.app.loadManagementData();
    }
}

function exportData() {
    // تصدير البيانات إلى CSV
    console.log('Exporting data to CSV');
    alert('سيتم تصدير البيانات في النسخة الكاملة من التطبيق');
}

function toggleSortOrder(button, field) {
    const icon = button.querySelector('i');
    
    // تبديل اتجاه الترتيب
    if (currentSort.field === field) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.field = field;
        currentSort.direction = 'asc';
    }
    
    // تحديث الأيقونة
    icon.className = currentSort.direction === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
    
    // إعادة تعيين أيقونات الأزرار الأخرى
    document.querySelectorAll('.sort-btn i').forEach(otherIcon => {
        if (otherIcon !== icon) {
            otherIcon.className = 'fas fa-sort';
        }
    });
    
    // تطبيق الترتيب
    sortMembers(currentSort.field, currentSort.direction);
}

function sortMembers(field, direction) {
    console.log('Sorting members by:', field, direction);
    // في التطبيق الكامل، سيتم تنفيذ المنطق الفعلي للترتيب هنا
}

function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        updatePagination();
    }
}

function goToNextPage() {
    const totalPages = Math.ceil(allMembersData.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        updatePagination();
    }
}

function changePageSize() {
    pageSize = parseInt(document.getElementById('page-size').value);
    currentPage = 1;
    updatePagination();
}

function updatePagination() {
    const totalPages = Math.ceil(allMembersData.length / pageSize);
    document.getElementById('pagination-info').textContent = `الصفحة ${currentPage} من ${totalPages}`;
    
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    // عرض البيانات للصفحة الحالية
    displayCurrentPage();
}

function displayCurrentPage() {
    // في التطبيق الكامل، سيتم عرض البيانات للصفحة الحالية فقط
    console.log('Displaying page:', currentPage);
}