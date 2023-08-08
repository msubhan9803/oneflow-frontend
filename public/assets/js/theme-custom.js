// File for your custom JavaScript



// TABLE SEARCH, SORT AND FILTER

var itemsPerPage = 10;
var currentPage = 1;
var totalItems = $('.js-table tbody tr').length;
var originalTableRows = $('.js-table tbody tr').clone(); // Save the original table rows for resetting
var sortingStates = [0, 0, 0, 0, 0, 0]; // Array to store sorting states for each column

function displayTableRows(pageNumber) {
  var startIndex = (pageNumber - 1) * itemsPerPage;
  var endIndex = startIndex + itemsPerPage;
  var displayedRows = $('.js-table tbody tr').hide().slice(startIndex, endIndex).show();

  if (displayedRows.length === 0) {
    $('#noResultsMsg').show();
  } else {
    $('#noResultsMsg').hide();
  }
}

function updatePaginationNav() {
  var totalPages = Math.ceil(totalItems / itemsPerPage);
  var paginationNav = $('#paginationNav').find('ul');
  paginationNav.empty();

  for (var i = 1; i <= totalPages; i++) {
    var pageLink = $('<li class="page-item"></li>');
    var pageButton = $('<a class="page-link" href="#">' + i + '</a>');

    pageLink.append(pageButton);
    paginationNav.append(pageLink);

    pageButton.on('click', function () {
      var pageNumber = parseInt($(this).text());
      currentPage = pageNumber;
      displayTableRows(currentPage);
      updatePaginationNav();
    });

    if (i === currentPage) {
      pageLink.addClass('active');
    }
  }
}



function performSearch(searchQuery, statusFilter) {
  var filteredRows = originalTableRows.filter(function () {
    var statusText = $(this).find('td:last').text().toLowerCase();
    var searchText = $(this).text().toLowerCase();
    return (searchQuery === '' || searchText.indexOf(searchQuery.toLowerCase()) !== -1) &&
      (statusFilter === '' || statusText.indexOf(statusFilter.toLowerCase()) !== -1);
  });

  totalItems = filteredRows.length;
  $('.js-table tbody').empty().append(filteredRows);
  displayTableRows(1);
  updatePaginationNav();
}




function sortTable(columnIndex, dataType) {
  // Toggle sorting state for the clicked column
  sortingStates[columnIndex] = (sortingStates[columnIndex] + 1) % 3;

  var rows = $('.js-table tbody tr').get();
  rows.sort(function (a, b) {
    var aValue = $(a).children('td').eq(columnIndex).text().toLowerCase();
    var bValue = $(b).children('td').eq(columnIndex).text().toLowerCase();

    if (dataType === 'number') {
      var result = parseFloat(aValue) - parseFloat(bValue);
    } else {
      var result = aValue.localeCompare(bValue);
    }

    // Apply sorting direction based on sorting state
    if (sortingStates[columnIndex] === 1) {
      return result;
    } else if (sortingStates[columnIndex] === 2) {
      return -result;
    } else {
      return 0;
    }
  });

  $('.js-table tbody').empty().append(rows);
  displayTableRows(1);
  updatePaginationNav();
}

displayTableRows(currentPage);
updatePaginationNav();

$('#searchInput').on('keyup', function () {
  var searchQuery = $(this).val();
  var statusFilter = $('#statusFilter').val();
  performSearch(searchQuery, statusFilter);
});

$('#statusFilter').on('change', function () {
  var searchQuery = $('#searchInput').val();
  var statusFilter = $(this).val();
  performSearch(searchQuery, statusFilter);
});


$('th[data-sort]').on('click', function () {
  var columnIndex = $(this).index();
  var dataType = $(this).data('sort');
  sortTable(columnIndex, dataType);

  // Toggle the rotation class for the filter icon
  var filterIcon = $(this).find('i.bi-filter');
  filterIcon.toggleClass('bi-rotate', sortingStates[columnIndex] !== 0);
});
