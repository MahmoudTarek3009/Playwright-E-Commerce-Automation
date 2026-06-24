# Bug Report — Tricentis Demo Web Shop

**Project:** Tricentis Demo Web Shop UI Automation      
**URL:** https://demowebshop.tricentis.com      
**Reported By:** Mahmoud Tarek          
**Date:** 2026-06-22        
**Environment:** Windows Windows 11 (version 25H2) | Chrome (Version 148.0.7778.97)     

---

## BUG-001 — Cart Badge Does Not Update After Adding Item Without Page Reload

### Summary
After adding a product to the cart from a product detail page and navigating back, the cart badge in the header still shows `(0)`. A hard refresh is required to reflect the correct count.

### Severity
 **Medium**

### Type
Functional

### URL
Any product detail page (e.g. `https://demowebshop.tricentis.com/smartphone`)

### Steps to Reproduce

| Step | Action |
|------|--------|
| 1 | Navigate to any product detail page from Webshop page |
| 2 | Click **"Add to cart"** |
| 3 | Observe the cart badge in the top navigation |
| 4 | Navigate back using the browser back button |
| 5 | Observe the cart badge again |

### Expected Result
- Cart badge updates immediately to `(1)` after adding the item.
- Badge count persists correctly after navigating back.

### Actual Result
- Cart badge remains at `(0)` after adding the item and navigating back.
- Only updates to the correct count after a **hard refresh (Ctrl+Shift+R)**.


### Screenshots / Evidence
**Before Adding product to Cart**
![Before Adding product to Cart](screenshots/before_add.png)
**After Adding product to Cart**
![After Adding product to Cart](screenshots/after_add.png)
**After Navigating Back**
![After Navigating Back](screenshots/after_navigating_back.png)

---

## BUG-002 — "In Stock" Products Has No "Add to Cart" Button

### Summary
The product page for **Diamond Tennis Bracelet** at `https://demowebshop.tricentis.com/diamond-tennis-bracelet` displays an "In stock" availability status but renders no "Add to cart" button, making it impossible for users to purchase the item.

### Severity
 **Critical**

### Type
Functional

### URL
https://demowebshop.tricentis.com/diamond-tennis-bracelet

### Steps to Reproduce

| Step | Action |
|------|--------|
| 1 | Navigate to `https://demowebshop.tricentis.com/diamond-tennis-bracelet` |
| 2 | Observe the product availability label |
| 3 | Look for the "Add to cart" button |

### Expected Result
- Product is marked **"In stock"**.
- An **"Add to cart"** button is present and functional.

### Actual Result
- Product is marked **"In stock"**.
- **No "Add to cart" button** is rendered on the page.
- User has no way to add the product to the cart.

### Screenshots / Evidence
![View For Product](screenshots/product_view.png)

---
