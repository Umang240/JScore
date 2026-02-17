// Closure for task manager
function createTaskManager(){
    let completedCount = 0;  //private variable , block-scoped
    function incrementCompleted(){
        completedCount++;
    }
    function completeCount(){
        return completedCount;
    }

    return {
        incrementCompleted,
        completeCount
    }
}

//task constructer
function Task(title, manager){
    this.title = title;
    this.completed = false;
    this.manager = manager;
}

// Prototype methods for tasks

Task.prototype.markComplete = function(){
    this.completed = true;
    this.manager.incrementCompleted();
}

Task.prototype.editTitle = function(newTitle){
    this.title = newTitle;
}

Task.prototype.showStatus = function() {
  console.log(`${this.title} → ${this.completed ? "Done" : "Pending"}`);
};

const manager = createTaskManager();
const task1 = new Task("Deploy app", manager);
const task2 = new Task("Fix bug", manager);
task1.markComplete();
task2.editTitle("Fix critical bug");
task1.showStatus();
task2.showStatus();
console.log("Total completed:", manager.completeCount());

//more evaluation to be done in project....