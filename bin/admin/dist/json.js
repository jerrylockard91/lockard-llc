"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toPrismaJson = toPrismaJson;
function toPrismaJson(value) {
    return JSON.parse(JSON.stringify(value ?? null));
}
