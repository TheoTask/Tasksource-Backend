"use strict";
// src/careers/careers.controller.ts
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CareersController = void 0;
const common_1 = require("@nestjs/common");
let CareersController = (() => {
    let _classDecorators = [(0, common_1.Controller)('careers')];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _instanceExtraInitializers = [];
    let _getAllCareers_decorators;
    let _getSingleCareers_decorators;
    var CareersController = _classThis = class {
        constructor() {
            this.careers = (__runInitializers(this, _instanceExtraInitializers), [
                {
                    id: 1,
                    title: 'Behind our growth-driven workplace culture',
                    description: 'Explore how Task Source builds a workplace focused on learning and growth.',
                },
                {
                    id: 2,
                    title: 'How teams improve productivity',
                    description: 'Simple ideas to improve daily workflow and team performance.',
                },
                {
                    "id": "24",
                    "title": "Accounts Executive",
                    "experience": null,
                    "location": "Indore"
                },
                {
                    "id": "26",
                    "title": "Back Office Executive",
                    "experience": null,
                    "location": "Indore"
                },
                {
                    "id": "23",
                    "title": "Content Writer",
                    "experience": null,
                    "location": "Indore"
                },
                {
                    "id": "27",
                    "title": "HR Executive (Female Candidates Only)",
                    "experience": null,
                    "location": "Indore"
                },
                {
                    "id": "25",
                    "title": "Sales Executive",
                    "experience": null,
                    "location": "Indore"
                },
                {
                    "id": "10",
                    "title": "Vice President of Technology",
                    "experience": "Minimum 8 Years",
                    "location": " Indore"
                }
            ]);
        }
        getAllCareers() {
            return {
                success: true,
                data: this.careers,
            };
        }
        getSingleCareers(id) {
            const careers = this.careers.find((item) => item.id === Number(id));
            return {
                success: true,
                data: careers || null,
            };
        }
    };
    __setFunctionName(_classThis, "CareersController");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _getAllCareers_decorators = [(0, common_1.Get)()];
        _getSingleCareers_decorators = [(0, common_1.Get)(':id')];
        __esDecorate(_classThis, null, _getAllCareers_decorators, { kind: "method", name: "getAllCareers", static: false, private: false, access: { has: obj => "getAllCareers" in obj, get: obj => obj.getAllCareers }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(_classThis, null, _getSingleCareers_decorators, { kind: "method", name: "getSingleCareers", static: false, private: false, access: { has: obj => "getSingleCareers" in obj, get: obj => obj.getSingleCareers }, metadata: _metadata }, null, _instanceExtraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        CareersController = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return CareersController = _classThis;
})();
exports.CareersController = CareersController;
//# sourceMappingURL=careers.controller.js.map