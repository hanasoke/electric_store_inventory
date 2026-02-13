app.config(function($routeProvider) {
    $routeProvider
        .when('/categories', {
            templateUrl: 'app/views/categories.html',
            controller: 'CategoryController'
        })
        .when('/items', {
            templateUrl: 'app/views/items.html',
            controller: 'ItemController'
        })
        .otherwise({
            redirectTo: '/categories'
        });
});
