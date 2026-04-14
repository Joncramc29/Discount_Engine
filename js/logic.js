function applyDiscount() {
    let purchaseAmount = parseFloat(document.getElementById("discountAmount").value);
    let hasCoupon = document.getElementById("hasCoupon").value === "true";
    
    if (isNaN(purchaseAmount) || purchaseAmount <= 0) {
        document.getElementById("totalDiscount").innerHTML = "Please enter a valid purchase amount";
        return;
    }
    
    let finalPrice = purchaseAmount 
        * (purchaseAmount > 100 ? 0.80 : (purchaseAmount > 50 ? 0.90 : 1))
        * (hasCoupon ? 0.90 : 1);
    
    let discountType = purchaseAmount > 100 ? '20%' : (purchaseAmount > 50 ? '10%' : '0%');
    let couponMsg = hasCoupon ? ' + 10% coupon' : '';
    
    document.getElementById("totalDiscount").innerHTML = `
        <strong>Original:</strong> $${purchaseAmount.toFixed(2)}<br>
        <strong>Discount:</strong> ${discountType}${couponMsg}<br>
        <strong>Final:</strong> $${finalPrice.toFixed(2)}
    `;
}