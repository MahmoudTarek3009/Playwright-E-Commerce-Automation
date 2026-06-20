const { expect } = require("@playwright/test");

// @ts-check
/** @typedef {import('@playwright/test').Page} Page */

class SearchPage{
    
  /** @param {Page} page */
    constructor(page){
        this.page = page;

    }
   
}

module.exports = {SearchPage};