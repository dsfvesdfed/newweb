const mongoose = require('mongoose'); 


const tasks = [{
  taskName: "work", 
  description: "work hard", 
  dueDate: new Date("yyyy-mm-dd"), 
  remuneration: 1500, 
  vehicle: "non", 
  mode: "automatique", 
  taskStatus: "en cours" 
}]; 
mongoose.connect('') 
  .then(() => { 
    console.log('Connexion à MongoDB établie.'); 
 
    // Insérer les données 
    return Task.insertMany(tasks); 
  }) 
  .then(() => { 
    console.log('Données insérées.'); 
  }) 
  .catch((error) => { 
    console.error('Erreur:', error); 
  }) 
  .finally(() => { 
    mongoose.connection.close(); 
  });