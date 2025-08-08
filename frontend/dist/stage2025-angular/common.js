"use strict";
(self["webpackChunkstage2025_angular"] = self["webpackChunkstage2025_angular"] || []).push([["common"],{

/***/ 1208:
/*!**************************************************!*\
  !*** ./src/app/core/services/address.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddressService: () => (/* binding */ AddressService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @environments/environment */ 5312);




class AddressService {
  constructor() {
    this.http = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient);
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/addresses`;
  }
  list() {
    return this.http.get(this.apiUrl);
  }
  create(address) {
    return this.http.post(this.apiUrl, address);
  }
  update(addressId, address) {
    return this.http.put(`${this.apiUrl}/${addressId}`, address);
  }
  delete(addressId) {
    return this.http.delete(`${this.apiUrl}/${addressId}`);
  }
  static {
    this.ɵfac = function AddressService_Factory(t) {
      return new (t || AddressService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: AddressService,
      factory: AddressService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 8544:
/*!************************************************!*\
  !*** ./src/app/core/services/order.service.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderService: () => (/* binding */ OrderService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @environments/environment */ 5312);




class OrderService {
  constructor() {
    this.http = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient);
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/orders`;
  }
  getOrders() {
    return this.http.get(this.apiUrl);
  }
  getOrderById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  // Backend expects POST /api/orders/create?addressId=...&shippingFee=...
  createOrder(addressId, shippingFee) {
    return this.http.post(`${this.apiUrl}/create`, null, {
      params: {
        addressId: String(addressId),
        shippingFee: String(shippingFee)
      }
    });
  }
  updateOrderStatus(id, status) {
    return this.http.patch(`${this.apiUrl}/${id}/status`, null, {
      params: {
        status
      }
    });
  }
  cancelOrder(id) {
    // No specific cancel endpoint provided; could be implemented when backend supports
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  // Admin methods
  getAllOrders() {
    return this.http.get(`${this.apiUrl}`);
  }
  getOrdersByStatus(status) {
    return this.http.get(`${this.apiUrl}`, {
      params: {
        status
      }
    });
  }
  static {
    this.ɵfac = function OrderService_Factory(t) {
      return new (t || OrderService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: OrderService,
      factory: OrderService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 7359:
/*!**************************************************!*\
  !*** ./src/app/core/services/product.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProductService: () => (/* binding */ ProductService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @environments/environment */ 5312);




class ProductService {
  constructor() {
    this.http = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient);
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api`;
  }
  getAllProducts() {
    return this.http.get(`${this.apiUrl}/products`);
  }
  getProductById(id) {
    return this.http.get(`${this.apiUrl}/products/${id}`);
  }
  getProductsByCategory(categoryName) {
    // Backend expects category as query param: /api/products?category=NAME
    return this.http.get(`${this.apiUrl}/products`, {
      params: {
        category: categoryName
      }
    });
  }
  // Optional combined filter support (category and supplier)
  getProductsFiltered(params) {
    return this.http.get(`${this.apiUrl}/products`, {
      params: {
        ...params
      }
    });
  }
  createProduct(product) {
    return this.http.post(`${this.apiUrl}/products`, product);
  }
  updateProduct(id, product) {
    return this.http.put(`${this.apiUrl}/products/${id}`, product);
  }
  deleteProduct(id) {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }
  getAllCategories() {
    return this.http.get(`${this.apiUrl}/categories`);
  }
  getCategoryById(id) {
    return this.http.get(`${this.apiUrl}/categories/${id}`);
  }
  createCategory(category) {
    return this.http.post(`${this.apiUrl}/categories`, category);
  }
  updateCategory(id, category) {
    return this.http.put(`${this.apiUrl}/categories/${id}`, category);
  }
  deleteCategory(id) {
    return this.http.delete(`${this.apiUrl}/categories/${id}`);
  }
  static {
    this.ɵfac = function ProductService_Factory(t) {
      return new (t || ProductService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: ProductService,
      factory: ProductService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=common.js.map