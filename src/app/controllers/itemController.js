app.controller('ItemController', function($scope, ItemService, CategoryService) {

    $scope.items = [];
    $scope.categories = [];

    function loadItems() {
        ItemService.getAll().then(function(response) {
            $scope.items = response.data;
        });
    }

    function loadCategories() {
        CategoryService.getAll().then(function(response) {
            $scope.categories = response.data;
        });
    }

    $scope.saveItem = function() {
        ItemService.create($scope.newItem).then(function() {
            loadItems();
            $scope.newItem = {};
        });
    };

    loadItems();
    loadCategories();
});
