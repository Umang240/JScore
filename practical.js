function Employee(name) {
  this.name = name;
}

Employee.prototype.works = function(){
    console.log(`${this.name} works for the company`);
}

function Manager(name){
    Employee.call(this,name);
}

Manager.prototype = Object.create(Employee.prototype);
Manager.prototype.constructor = Manager;

Manager.prototype.approveLeave = function(){
    console.log(`${this.name} is manager and can approve leave for employee.`);
}

function Ceo(name){
    Manager.call(this, name);
}

 Ceo.prototype = Object.create(Manager.prototype);
 Ceo.prototype.constructor = Manager;

 Ceo.prototype.setBudget = function(){
    console.log(`${this.name} sets budget for company.`);
}

const manager = new Manager("abc");
manager.works();
manager.approveLeave();

const ceo = new  Ceo("xyz");
ceo.works();
ceo.approveLeave();
ceo.setBudget();