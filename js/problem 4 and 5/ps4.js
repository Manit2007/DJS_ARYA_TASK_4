class User{ 
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    viewdata(){
        console.log('Viewing website data');
    }
}
class Admin extends User{
    constructor(name, email){
        super(name, email);
    }
    edit(){
        console.log('Editing website data');
    }
}

let user1 = new User('spiderman','friendlyneighbor@gmail.com');
user1.viewdata();

let admin1 = new Admin('ironman', 'Billionaregeniusplayboy@gmail.com');
admin1.viewdata();
admin1.edit();