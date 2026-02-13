app.controller('CategoryController', function($scope, CategoryService) {

    $scope.categories = [];

    function loadData() {
        CategoryService.getAll().then(function(response) {
            $scope.categories = response.data;
        });
    }

    $scope.saveCategory = function() {
        CategoryService.create($scope.newCategory).then(function() {
            loadData();
            $scope.newCategory = {};
        });
    };

    loadData();
});
