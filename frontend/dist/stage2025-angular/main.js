"use strict";
(self["webpackChunkstage2025_angular"] = self["webpackChunkstage2025_angular"] || []).push([["main"],{

/***/ 92:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/toolbar */ 9552);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/sidenav */ 7049);
/* harmony import */ var _angular_material_list__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/list */ 943);
/* harmony import */ var _angular_material_menu__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/menu */ 1034);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_badge__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/badge */ 6256);
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/services/auth.service */ 8010);
/* harmony import */ var _core_services_cart_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./core/services/cart.service */ 3661);
/* harmony import */ var _core_store_auth_auth_selectors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./core/store/auth/auth.selectors */ 2319);
/* harmony import */ var _core_store_auth_auth_actions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./core/store/auth/auth.actions */ 4134);
/* harmony import */ var _angular_material_divider__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/divider */ 4102);



























function AppComponent_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function AppComponent_button_2_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r1);
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      const sidenav_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](13);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](sidenav_r2.toggle());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "menu");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
}
function AppComponent_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "button", 20)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3, "shopping_cart");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "button", 21)(5, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6, "account_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](8, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "mat-menu", null, 2)(11, "button", 22)(12, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](13, "person");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14, " Profile ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "button", 23)(16, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](17, "receipt");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](18, " My Orders ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](19, "mat-divider");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function AppComponent_ng_container_7_Template_button_click_20_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r3);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r3.logout());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](21, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](22, "logout");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23, " Logout ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    let tmp_6_0;
    const userMenu_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](10);
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("matBadge", ctx_r3.cartItemCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("matMenuTriggerFor", userMenu_r5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", (tmp_6_0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](8, 3, ctx_r3.user$)) == null ? null : tmp_6_0.username, " ");
  }
}
function AppComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 25)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "login");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3, " Login ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function AppComponent_a_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "a", 26)(1, "mat-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "admin_panel_settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4, "Admin Panel");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
}
class AppComponent {
  constructor() {
    this.store = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_ngrx_store__WEBPACK_IMPORTED_MODULE_5__.Store);
    this.authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_core_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService);
    this.cartService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.inject)(_core_services_cart_service__WEBPACK_IMPORTED_MODULE_1__.CartService);
    this.user$ = this.store.select(_core_store_auth_auth_selectors__WEBPACK_IMPORTED_MODULE_2__.selectUser);
    this.isAuthenticated$ = this.store.select(_core_store_auth_auth_selectors__WEBPACK_IMPORTED_MODULE_2__.selectIsAuthenticated);
    this.cartItemCount = 0;
    this.isAdmin = false;
  }
  ngOnInit() {
    const token = localStorage.getItem("token");
    if (token) {
      this.store.dispatch(_core_store_auth_auth_actions__WEBPACK_IMPORTED_MODULE_3__.AuthActions.checkAuthStatus());
    }
    this.user$.subscribe(user => {
      this.isAdmin = user?.role === "ADMIN";
    });
    this.cartService.getCart().subscribe(cart => {
      this.cartItemCount = cart?.items?.length || 0;
    });
  }
  logout() {
    this.store.dispatch(_core_store_auth_auth_actions__WEBPACK_IMPORTED_MODULE_3__.AuthActions.logout());
  }
  static {
    this.ɵfac = function AppComponent_Factory(t) {
      return new (t || AppComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
      decls: 39,
      vars: 8,
      consts: [["loginButton", ""], ["sidenav", ""], ["userMenu", "matMenu"], [1, "app-container"], [1, "app-toolbar"], ["mat-icon-button", "", 3, "click", 4, "ngIf"], [1, "app-title"], [1, "spacer"], [4, "ngIf", "ngIfElse"], [1, "sidenav-container"], ["mode", "side", "opened", "false", 1, "sidenav"], ["mat-list-item", "", "routerLink", "/products", "routerLinkActive", "active"], ["matListItemIcon", ""], ["matListItemTitle", ""], ["mat-list-item", "", "routerLink", "/cart", "routerLinkActive", "active"], ["mat-list-item", "", "routerLink", "/orders", "routerLinkActive", "active"], ["mat-list-item", "", "routerLink", "/profile", "routerLinkActive", "active"], ["mat-list-item", "", "routerLink", "/admin", "routerLinkActive", "active", 4, "ngIf"], [1, "main-content"], ["mat-icon-button", "", 3, "click"], ["mat-icon-button", "", "routerLink", "/cart", "matBadgeColor", "accent", 3, "matBadge"], ["mat-button", "", 3, "matMenuTriggerFor"], ["mat-menu-item", "", "routerLink", "/profile"], ["mat-menu-item", "", "routerLink", "/orders"], ["mat-menu-item", "", 3, "click"], ["mat-button", "", "routerLink", "/auth/login"], ["mat-list-item", "", "routerLink", "/admin", "routerLinkActive", "active"]],
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 3)(1, "mat-toolbar", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, AppComponent_button_2_Template, 3, 0, "button", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](3, "async");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5, "Stage 2025");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](6, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](7, AppComponent_ng_container_7_Template, 24, 5, "ng-container", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](8, "async");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](9, AppComponent_ng_template_9_Template, 4, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "mat-sidenav-container", 9)(12, "mat-sidenav", 10, 1)(14, "mat-nav-list")(15, "a", 11)(16, "mat-icon", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](17, "inventory");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19, "Products");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "a", 14)(21, "mat-icon", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](22, "shopping_cart");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](23, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](24, "Cart");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](25, "a", 15)(26, "mat-icon", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](27, "receipt");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](28, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](29, "Orders");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](30, "a", 16)(31, "mat-icon", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](32, "person");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](33, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](34, "Profile");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](35, "mat-divider");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](36, AppComponent_a_36_Template, 5, 0, "a", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](37, "mat-sidenav-content", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](38, "router-outlet");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          const loginButton_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵreference"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](3, 4, ctx.isAuthenticated$));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind1"](8, 6, ctx.isAuthenticated$))("ngIfElse", loginButton_r6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.isAdmin);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.AsyncPipe, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterOutlet, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterLink, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterLinkActive, _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_8__.MatToolbarModule, _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_8__.MatToolbar, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_9__.MatIconButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_10__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_10__.MatIcon, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_11__.MatSidenavModule, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_11__.MatSidenav, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_11__.MatSidenavContainer, _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_11__.MatSidenavContent, _angular_material_list__WEBPACK_IMPORTED_MODULE_12__.MatListModule, _angular_material_list__WEBPACK_IMPORTED_MODULE_12__.MatNavList, _angular_material_list__WEBPACK_IMPORTED_MODULE_12__.MatListItem, _angular_material_list__WEBPACK_IMPORTED_MODULE_12__.MatListItemIcon, _angular_material_divider__WEBPACK_IMPORTED_MODULE_13__.MatDivider, _angular_material_list__WEBPACK_IMPORTED_MODULE_12__.MatListItemTitle, _angular_material_menu__WEBPACK_IMPORTED_MODULE_14__.MatMenuModule, _angular_material_menu__WEBPACK_IMPORTED_MODULE_14__.MatMenu, _angular_material_menu__WEBPACK_IMPORTED_MODULE_14__.MatMenuItem, _angular_material_menu__WEBPACK_IMPORTED_MODULE_14__.MatMenuTrigger, _angular_material_badge__WEBPACK_IMPORTED_MODULE_15__.MatBadgeModule, _angular_material_badge__WEBPACK_IMPORTED_MODULE_15__.MatBadge, _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__.MatSnackBarModule],
      styles: [".app-container[_ngcontent-%COMP%] {\n  height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n\n.app-toolbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 1000;\n  background: rgba(255, 255, 255, 0.02);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n  -webkit-backdrop-filter: blur(12px);\n          backdrop-filter: blur(12px);\n}\n\n.app-title[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 500;\n}\n\n.spacer[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n}\n\n.sidenav-container[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.sidenav[_ngcontent-%COMP%] {\n  width: 250px;\n  background: rgba(255, 255, 255, 0.02) !important;\n  border-right: 1px solid rgba(255, 255, 255, 0.06);\n}\n\n.main-content[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n\n.active[_ngcontent-%COMP%] {\n  background-color: rgba(0, 0, 0, 0.04);\n}\n\n@media (max-width: 768px) {\n  .main-content[_ngcontent-%COMP%] {\n    padding: 10px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvYXBwLmNvbXBvbmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNFLGFBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7QUFBTjs7QUFHSTtFQUNFLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7RUFDQSxxQ0FBQTtFQUNBLGtEQUFBO0VBQ0EsbUNBQUE7VUFBQSwyQkFBQTtBQUFOOztBQUdJO0VBQ0UsaUJBQUE7RUFDQSxnQkFBQTtBQUFOOztBQUdJO0VBQ0UsY0FBQTtBQUFOOztBQUdJO0VBQ0UsT0FBQTtBQUFOOztBQUdJO0VBQ0UsWUFBQTtFQUNBLGdEQUFBO0VBQ0EsaURBQUE7QUFBTjs7QUFHSTtFQUNFLGFBQUE7QUFBTjs7QUFHSTtFQUNFLHFDQUFBO0FBQU47O0FBR0k7RUFDRTtJQUNFLGFBQUE7RUFBTjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgLmFwcC1jb250YWluZXIge1xuICAgICAgaGVpZ2h0OiAxMDB2aDtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIH1cblxuICAgIC5hcHAtdG9vbGJhciB7XG4gICAgICBwb3NpdGlvbjogc3RpY2t5O1xuICAgICAgdG9wOiAwO1xuICAgICAgei1pbmRleDogMTAwMDtcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wMik7XG4gICAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjA2KTtcbiAgICAgIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMnB4KTtcbiAgICB9XG5cbiAgICAuYXBwLXRpdGxlIHtcbiAgICAgIGZvbnQtc2l6ZTogMS41cmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICB9XG5cbiAgICAuc3BhY2VyIHtcbiAgICAgIGZsZXg6IDEgMSBhdXRvO1xuICAgIH1cblxuICAgIC5zaWRlbmF2LWNvbnRhaW5lciB7XG4gICAgICBmbGV4OiAxO1xuICAgIH1cblxuICAgIC5zaWRlbmF2IHtcbiAgICAgIHdpZHRoOiAyNTBweDtcbiAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wMikgIWltcG9ydGFudDtcbiAgICAgIGJvcmRlci1yaWdodDogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4wNik7XG4gICAgfVxuXG4gICAgLm1haW4tY29udGVudCB7XG4gICAgICBwYWRkaW5nOiAyMHB4O1xuICAgIH1cblxuICAgIC5hY3RpdmUge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjA0KTtcbiAgICB9XG5cbiAgICBAbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgICAgIC5tYWluLWNvbnRlbnQge1xuICAgICAgICBwYWRkaW5nOiAxMHB4O1xuICAgICAgfVxuICAgIH1cbiAgIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 2181:
/*!*******************************!*\
  !*** ./src/app/app.routes.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/guards/auth.guard */ 4978);
/* harmony import */ var _core_guards_admin_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./core/guards/admin.guard */ 7823);


const routes = [{
  path: "",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_material_fesm2022_card_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_features_home_home_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./features/home/home.component */ 3738)).then(m => m.HomeComponent)
}, {
  path: "auth",
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_auth_auth_routes_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/auth/auth.routes */ 9105)).then(m => m.authRoutes)
}, {
  path: "products",
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_products_products_routes_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/products/products.routes */ 3285)).then(m => m.productsRoutes)
}, {
  path: "cart",
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_cart_cart_routes_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/cart/cart.routes */ 9329)).then(m => m.cartRoutes),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: "orders",
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_orders_orders_routes_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/orders/orders.routes */ 9871)).then(m => m.ordersRoutes),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: "profile",
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_profile_profile_routes_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/profile/profile.routes */ 1915)).then(m => m.profileRoutes),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: "admin",
  loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_features_admin_admin_routes_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./features/admin/admin.routes */ 8247)).then(m => m.adminRoutes),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard, _core_guards_admin_guard__WEBPACK_IMPORTED_MODULE_1__.adminGuard]
}, {
  path: "**",
  redirectTo: "/products"
}];

/***/ }),

/***/ 7823:
/*!********************************************!*\
  !*** ./src/app/core/guards/admin.guard.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   adminGuard: () => (/* binding */ adminGuard)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 4334);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _store_auth_auth_selectors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../store/auth/auth.selectors */ 2319);





const adminGuard = () => {
  const store = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ngrx_store__WEBPACK_IMPORTED_MODULE_2__.Store);
  const router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router);
  return store.select(_store_auth_auth_selectors__WEBPACK_IMPORTED_MODULE_0__.selectUser).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.map)(user => {
    if (user?.role === "ADMIN") {
      return true;
    }
    router.navigate(["/products"]);
    return false;
  }));
};

/***/ }),

/***/ 4978:
/*!*******************************************!*\
  !*** ./src/app/core/guards/auth.guard.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authGuard: () => (/* binding */ authGuard)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth.service */ 8010);



const authGuard = () => {
  const authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService);
  const router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router);
  if (authService.isAuthenticated()) {
    return true;
  }
  router.navigate(["/auth/login"]);
  return false;
};

/***/ }),

/***/ 3622:
/*!*******************************************************!*\
  !*** ./src/app/core/interceptors/auth.interceptor.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authInterceptor: () => (/* binding */ authInterceptor)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/auth.service */ 8010);


const authInterceptor = (req, next) => {
  const authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService);
  const token = authService.getToken();
  // Endpoints that should NOT receive the token
  const noAuthEndpoints = ['/api/auth/login', '/api/auth/signup', '/api/auth/verify-email', '/api/auth/login/verify-otp', '/api/auth/resend-otp', '/api/auth/forgot-password', '/api/auth/reset-password'];
  // Check if the request URL ends with one of the above endpoints
  const shouldSkipAuth = noAuthEndpoints.some(endpoint => req.url.endsWith(endpoint));
  if (token && !shouldSkipAuth) {
    return next(req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      },
      withCredentials: true
    }));
  }
  return next(req);
};

/***/ }),

/***/ 9446:
/*!********************************************************!*\
  !*** ./src/app/core/interceptors/error.interceptor.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   errorInterceptor: () => (/* binding */ errorInterceptor)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 1318);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 7919);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
// src/app/core/interceptors/error.interceptor.ts




const errorInterceptor = (req, next) => {
  const router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router);
  const snackBar = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_2__.MatSnackBar);
  return next(req).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.catchError)(error => {
    let errorMessage = "An error occurred";
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      switch (error.status) {
        case 401:
          errorMessage = "Unauthorized access";
          localStorage.removeItem("token");
          router.navigate(["/auth/login"]);
          break;
        case 403:
          errorMessage = "Access forbidden";
          break;
        case 404:
          errorMessage = "Resource not found";
          break;
        case 500:
          errorMessage = "Internal server error";
          break;
        default:
          errorMessage = error.error?.message || `Error: ${error.status}`;
      }
    }
    snackBar.open(errorMessage, "Close", {
      duration: 5000,
      horizontalPosition: "end",
      verticalPosition: "top"
    });
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.throwError)(() => error);
  }));
};

/***/ }),

/***/ 8010:
/*!***********************************************!*\
  !*** ./src/app/core/services/auth.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* binding */ AuthService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @environments/environment */ 5312);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 271);





class AuthService {
  constructor() {
    this.http = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient);
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/auth`;
  }
  signup(request) {
    return this.http.post(`${this.apiUrl}/signup`, request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(res => res.message));
  }
  verifyEmail(request) {
    return this.http.post(`${this.apiUrl}/verify-email`, request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(res => res.message));
  }
  // Update login method to handle OTP response
  login(request) {
    return this.http.post(`${this.apiUrl}/login`, request);
  }
  loginVerifyOtp(request) {
    return this.http.post(`${this.apiUrl}/login/verify-otp`, request);
  }
  resendOtp(email, type) {
    return this.http.post(`${this.apiUrl}/resend-otp`, {
      email,
      type
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(res => res.message));
  }
  forgotPassword(email) {
    return this.http.post(`${this.apiUrl}/forgot-password`, {
      email
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(res => res.message));
  }
  resetPassword(email, otp, newPassword) {
    return this.http.post(`${this.apiUrl}/reset-password`, {
      email,
      otp,
      newPassword
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(res => res.message));
  }
  getCurrentUser() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/users/me`);
  }
  logout() {
    localStorage.removeItem("token");
  }
  getToken() {
    return localStorage.getItem("token");
  }
  setToken(token) {
    localStorage.setItem("token", token);
  }
  isAuthenticated() {
    const token = this.getToken();
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }
  static {
    this.ɵfac = function AuthService_Factory(t) {
      return new (t || AuthService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: AuthService,
      factory: AuthService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 3661:
/*!***********************************************!*\
  !*** ./src/app/core/services/cart.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CartService: () => (/* binding */ CartService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @environments/environment */ 5312);




class CartService {
  constructor() {
    this.http = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient);
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/api/cart`;
  }
  getCart() {
    return this.http.get(this.apiUrl);
  }
  addItemToCart(item) {
    return this.http.post(`${this.apiUrl}/add`, item);
  }
  updateItemQuantity(cartItemId, quantity) {
    return this.http.put(`${this.apiUrl}/item/${cartItemId}`, null, {
      params: {
        quantity: quantity.toString()
      }
    });
  }
  removeItemFromCart(cartItemId) {
    return this.http.delete(`${this.apiUrl}/item/${cartItemId}`);
  }
  clearCart() {
    return this.http.delete(`${this.apiUrl}/clear`);
  }
  static {
    this.ɵfac = function CartService_Factory(t) {
      return new (t || CartService)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: CartService,
      factory: CartService.ɵfac,
      providedIn: "root"
    });
  }
}

/***/ }),

/***/ 4134:
/*!*************************************************!*\
  !*** ./src/app/core/store/auth/auth.actions.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthActions: () => (/* binding */ AuthActions)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ngrx/store */ 1383);
// auth.actions.ts

const AuthActions = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createActionGroup)({
  source: "Auth",
  events: {
    Login: (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Login Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Login Requires OTP": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Login Verify OTP": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Login Complete": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    Signup: (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Signup Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Verify Email": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Verify Email Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Check Auth Status": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.emptyProps)(),
    "Load User Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    Logout: (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.emptyProps)(),
    "Auth Error": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Resend OTP": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Resend OTP Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Forgot Password": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Forgot Password Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Reset Password": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    "Reset Password Success": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.props)(),
    // New action to reset only UI state (loading, error, message, OTP flags)
    "Reset Auth UI": (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.emptyProps)()
  }
});

/***/ }),

/***/ 1427:
/*!*************************************************!*\
  !*** ./src/app/core/store/auth/auth.effects.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthEffects: () => (/* binding */ AuthEffects)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _ngrx_effects__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/effects */ 347);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 7953);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 3255);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 8764);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services/auth.service */ 8010);
/* harmony import */ var _auth_actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth.actions */ 4134);








class AuthEffects {
  constructor() {
    this.actions$ = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.Actions);
    this.authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_services_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService);
    this.router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router);
    // --- LOGIN ---
    this.login$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.login), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(({
      request
    }) => this.authService.login(request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.mergeMap)(response => {
      if (response && response.status === "OTP_REQUIRED") {
        // Redirect to verify-otp page with email as query param
        this.router.navigate(["/auth/verify-otp"], {
          queryParams: {
            email: request.identifier
          }
        });
        return [_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.loginRequiresOTP({
          email: request.identifier
        }), _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.loginSuccess({
          message: response.message || "OTP sent to your email. Please verify."
        })];
      } else {
        // If backend returns a JWT, handle that here (future)
        return [_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
          error: "Unexpected response from server."
        })];
      }
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
      error: error.message || "Login failed"
    })))))));
    // --- LOGIN OTP ---
    this.loginVerifyOtp$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.loginVerifyOTP), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(({
      request
    }) => this.authService.loginVerifyOtp(request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(response => {
      this.authService.setToken(response.token);
      return this.authService.getCurrentUser().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(user => _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.loginComplete({
        response,
        user
      })));
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
      error: error.message || "OTP verification failed"
    })))))));
    // After login/OTP, go to home
    this.loginSuccess$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.loginComplete), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(() => this.router.navigate(["/"]))), {
      dispatch: false
    });
    // --- SIGNUP ---
    this.signup$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.signup), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(({
      request
    }) => this.authService.signup(request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(message => _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.signupSuccess({
      message
    })), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
      error: error.message || "Signup failed"
    })))))));
    // After signup, go to email OTP verify
    this.signupSuccess$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.signupSuccess), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(action => {
      // Set this on the signup form submit
      const email = sessionStorage.getItem("signup_email");
      if (email) {
        this.router.navigate(["/auth/verify-email"], {
          queryParams: {
            email
          }
        });
      }
    })), {
      dispatch: false
    });
    // --- VERIFY EMAIL (signup) ---
    this.verifyEmail$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.verifyEmail), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(({
      request
    }) => this.authService.verifyEmail(request).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(message => _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.verifyEmailSuccess({
      message
    })), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
      error: error.message || "Email verification failed"
    })))))));
    this.verifyEmailSuccess$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.verifyEmailSuccess), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(() => this.router.navigate(["/auth/login"]))), {
      dispatch: false
    });
    // --- FORGOT PASSWORD ---
    this.forgotPassword$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.forgotPassword), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(({
      email
    }) => this.authService.forgotPassword(email).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(message => _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.forgotPasswordSuccess({
      message
    })), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
      error: error.message || "Failed to send reset OTP"
    })))))));
    // After forgot password, go to reset password page with email param
    this.forgotPasswordSuccess$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.forgotPasswordSuccess), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(action => {
      const email = sessionStorage.getItem("forgot_email");
      if (email) {
        this.router.navigate(["/auth/reset-password"], {
          queryParams: {
            email
          }
        });
      }
    })), {
      dispatch: false
    });
    // --- RESET PASSWORD (OTP + new pass) ---
    this.resetPassword$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.resetPassword), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(({
      email,
      otp,
      newPassword
    }) => this.authService.resetPassword(email, otp, newPassword).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(message => _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.resetPasswordSuccess({
      message
    })), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(error => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.authError({
      error: error.message || "Failed to reset password"
    })))))));
    this.resetPasswordSuccess$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.resetPasswordSuccess), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(() => this.router.navigate(["/"]))), {
      dispatch: false
    });
    // --- LOGOUT ---
    this.logout$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.logout), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.tap)(() => {
      this.authService.logout();
      this.router.navigate(["/auth/login"]);
    })), {
      dispatch: false
    });
    // --- CHECK AUTH STATUS ---
    this.checkAuthStatus$ = (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.createEffect)(() => this.actions$.pipe((0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_3__.ofType)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.checkAuthStatus), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.exhaustMap)(() => this.authService.getCurrentUser().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(user => _auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.loadUserSuccess({
      user
    })), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(_auth_actions__WEBPACK_IMPORTED_MODULE_1__.AuthActions.logout()))))));
  }
  static {
    this.ɵfac = function AuthEffects_Factory(t) {
      return new (t || AuthEffects)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: AuthEffects,
      factory: AuthEffects.ɵfac
    });
  }
}

/***/ }),

/***/ 433:
/*!*************************************************!*\
  !*** ./src/app/core/store/auth/auth.reducer.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authReducer: () => (/* binding */ authReducer)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _auth_actions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.actions */ 4134);
// auth.reducer.ts


const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  message: null,
  requiresOtp: false,
  otpEmail: null
};
const authReducer = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.createReducer)(initialState, (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.login, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.signup, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.verifyEmail, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.loginVerifyOTP, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.checkAuthStatus, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.resendOTP, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.forgotPassword, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.resetPassword, state => ({
  ...state,
  loading: true,
  error: null,
  message: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.loginRequiresOTP, (state, {
  email
}) => ({
  ...state,
  requiresOtp: true,
  otpEmail: email,
  loading: false,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.loginComplete, (state, {
  response,
  user
}) => ({
  ...state,
  user,
  isAuthenticated: true,
  loading: false,
  requiresOtp: false,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.loadUserSuccess, (state, {
  user
}) => ({
  ...state,
  user,
  isAuthenticated: true,
  loading: false
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.loginSuccess, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.signupSuccess, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.verifyEmailSuccess, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.resendOTPSuccess, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.forgotPasswordSuccess, _auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.resetPasswordSuccess, (state, {
  message
}) => ({
  ...state,
  loading: false,
  message,
  error: null
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.logout, () => ({
  ...initialState
})), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.authError, (state, {
  error
}) => ({
  ...state,
  loading: false,
  error,
  message: null,
  requiresOtp: false
})),
// Handle reset UI state action without logging out the user
(0,_ngrx_store__WEBPACK_IMPORTED_MODULE_1__.on)(_auth_actions__WEBPACK_IMPORTED_MODULE_0__.AuthActions.resetAuthUI, state => ({
  ...state,
  loading: false,
  error: null,
  message: null,
  requiresOtp: false,
  otpEmail: null
})));

/***/ }),

/***/ 2319:
/*!***************************************************!*\
  !*** ./src/app/core/store/auth/auth.selectors.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   selectAuthError: () => (/* binding */ selectAuthError),
/* harmony export */   selectAuthLoading: () => (/* binding */ selectAuthLoading),
/* harmony export */   selectAuthMessage: () => (/* binding */ selectAuthMessage),
/* harmony export */   selectAuthState: () => (/* binding */ selectAuthState),
/* harmony export */   selectIsAuthenticated: () => (/* binding */ selectIsAuthenticated),
/* harmony export */   selectOtpEmail: () => (/* binding */ selectOtpEmail),
/* harmony export */   selectRequiresOtp: () => (/* binding */ selectRequiresOtp),
/* harmony export */   selectUser: () => (/* binding */ selectUser)
/* harmony export */ });
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ngrx/store */ 1383);

const selectAuthState = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createFeatureSelector)("auth");
const selectUser = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.user);
const selectIsAuthenticated = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.isAuthenticated);
const selectAuthLoading = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.loading);
const selectAuthError = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.error);
const selectAuthMessage = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.message);
const selectRequiresOtp = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.requiresOtp);
const selectOtpEmail = (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_0__.createSelector)(selectAuthState, state => state.otpEmail);

/***/ }),

/***/ 5312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment)
/* harmony export */ });
const environment = {
  production: false,
  apiUrl: "http://localhost:8080"
};

/***/ }),

/***/ 4429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/platform-browser */ 436);
/* harmony import */ var _app_app_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.component */ 92);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_platform_browser_animations_async__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/platform-browser/animations/async */ 6970);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngrx/store */ 1383);
/* harmony import */ var _ngrx_effects__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ngrx/effects */ 347);
/* harmony import */ var _ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngrx/store-devtools */ 1925);
/* harmony import */ var _app_app_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app/app.routes */ 2181);
/* harmony import */ var _app_core_interceptors_auth_interceptor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app/core/interceptors/auth.interceptor */ 3622);
/* harmony import */ var _app_core_interceptors_error_interceptor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/core/interceptors/error.interceptor */ 9446);
/* harmony import */ var _app_core_store_auth_auth_reducer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./app/core/store/auth/auth.reducer */ 433);
/* harmony import */ var _app_core_store_auth_auth_effects__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./app/core/store/auth/auth.effects */ 1427);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./environments/environment */ 5312);














(0,_angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__.bootstrapApplication)(_app_app_component__WEBPACK_IMPORTED_MODULE_0__.AppComponent, {
  providers: [(0,_angular_router__WEBPACK_IMPORTED_MODULE_8__.provideRouter)(_app_app_routes__WEBPACK_IMPORTED_MODULE_1__.routes), (0,_angular_platform_browser_animations_async__WEBPACK_IMPORTED_MODULE_9__.provideAnimationsAsync)(), (0,_angular_common_http__WEBPACK_IMPORTED_MODULE_10__.provideHttpClient)((0,_angular_common_http__WEBPACK_IMPORTED_MODULE_10__.withInterceptors)([_app_core_interceptors_auth_interceptor__WEBPACK_IMPORTED_MODULE_2__.authInterceptor, _app_core_interceptors_error_interceptor__WEBPACK_IMPORTED_MODULE_3__.errorInterceptor])), (0,_ngrx_store__WEBPACK_IMPORTED_MODULE_11__.provideStore)({
    auth: _app_core_store_auth_auth_reducer__WEBPACK_IMPORTED_MODULE_4__.authReducer
  }), (0,_ngrx_effects__WEBPACK_IMPORTED_MODULE_12__.provideEffects)([_app_core_store_auth_auth_effects__WEBPACK_IMPORTED_MODULE_5__.AuthEffects]), (0,_ngrx_store_devtools__WEBPACK_IMPORTED_MODULE_13__.provideStoreDevtools)({
    maxAge: 25,
    logOnly: _environments_environment__WEBPACK_IMPORTED_MODULE_6__.environment.production
  })]
}).catch(err => console.error(err));

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map