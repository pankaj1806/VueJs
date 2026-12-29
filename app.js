//Root component options
const options = {
    data(){
        return {
            appName:'VueApp',
            number:192,
            id: 'h3Id',
            cls: 'cross',
            dynamicHTML: '<h1>Hello</h1>',
            count: 4,
            items : [
                'apple','mango','banana'
            ],
            person : {
                name: "Tansh",
                age: 21
            },
            showName : true,
            users:0,
            name:'',
            agree:false,
            country:"",
            travel:[]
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
        },
        usersCount(){
            this.users++
            console.log(`users count increased to ${this.users}`)
        }
    }
}


//application instance
const app = Vue.createApp(options)    //To make a app with vue


//view model instance of component
const vm = app.mount('#app')

console.log(vm.appName)