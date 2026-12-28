//Root component options
const options = {
    data(){
        return {
            appName:'VueApp',
            number:192,
            id: 'h3Id',
            cls: 'cross',
            dynamicHTML: '<h1>Hello</h1>',
            count: 4
        }
    },
    methods:{
        increment(){
            this.count++
            console.log(`counter increased to ${this.count}`)
        },
        incBy2(){
            this.count+=2
            console.log(`counter incresed to ${this.count}`)
        },
        showDate(){
            const date = new Date()
            return date.toUTCString()
        }
    }
}


//application instance
const app = Vue.createApp(options)    //To make a app with vue


//view model instance of component
const vm = app.mount('#app')

console.log(vm.appName)