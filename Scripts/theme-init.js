// Applies the saved theme before first paint (load in <head>, not deferred)
try{var t=localStorage.getItem("ntkt-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}
