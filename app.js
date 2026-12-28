//Root component options
const options = {
    data(){
        return {
            appName:'VueApp',
            number:192,
            id: 'h3Id',
            cls: 'cross',
            dynamicHTML: '<h1>Hello</h1>'
        }
    }
}


//application instance
const app = Vue.createApp(options)    //To make a app with vue


//view model instance of component
const vm = app.mount('#app')

console.log(vm.appName)