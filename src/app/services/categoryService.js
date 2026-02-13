app.service('CategoryService', function($http) {
    
    this.getAll = function() {
        return $http.get('/api/categories');
    };

    this.create = function(data) {
        return $http.post('/api/categories', data);
    };

});
