
      

        
function openForm(category) {
    
        window.open('../SellForm/SellForm.html?category=' + encodeURIComponent(category), '_blank');
    }


window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if(category) {
        document.getElementById('category').value = category;
    }
});

