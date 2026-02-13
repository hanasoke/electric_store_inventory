app.service('ItemService', function($http) {

    this.getAll = function() {
        return $http.get('/api/items');
    };

    this.create = function(data) {
        return $http.post('/api/items', data);
    };

});
