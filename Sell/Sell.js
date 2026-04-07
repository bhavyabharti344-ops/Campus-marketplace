
        function selectCategory(cat){
            const form = document.getElementById("sellForm");
            form.style.display = "block"; // show form
            document.getElementById("category").value = cat; // set category
            form.scrollIntoView({behavior: "smooth"}); // scroll to form
        }
    

