const plusButtons = document.querySelectorAll('.fa-plus-circle');
const minusButtons = document.querySelectorAll('.fa-minus-circle');
const deleteButtons = document.querySelectorAll('.fa-trash-alt');
const heartButtons = document.querySelectorAll('.fa-heart');
const totalPriceElement = document.querySelector('.total');

heartButtons.forEach(heartButton => {
    heartButton.addEventListener ("click" , () => {
           heartButton.classList.toggle("text-danger")
})
})
plusButtons.forEach(button => {
    button.addEventListener('click', () => { 
    const card = button.closest('.card');
    const quantityElement = card.querySelector('.quantity');
    let quantity = parseInt(quantityElement.textContent);
    quantity++;
    quantityElement.textContent = quantity
        
        calculateTotal();


});
})

minusButtons.forEach(button => {
    button.addEventListener('click', () => { 
        const card = button.closest('.card');
    const quantityElement = card.querySelector('.quantity');
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 0) {
        quantity--;
        quantityElement.textContent = quantity};
    
        calculateTotal();

    })
    })

deleteButtons.forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.card');
        const cardbody = button.closest('.card-body');
    
    
    cardbody.style.display = 'none';
    card.style.display = 'none';
    
    calculateTotal();
})

    })

function calculateTotal() {
    let total = 0;
    const productCards = document.querySelectorAll('.card');
    
    productCards.forEach(card => {
        if (card.style.display !== 'none') {
            const unitPrice = parseFloat(card.querySelector('.unit-price').textContent.replace('$', ''));
            const quantity = parseInt(card.querySelector('.quantity').textContent);
            total += unitPrice * quantity;
        }
    });
    
    totalPriceElement.textContent = total + ' $';
}