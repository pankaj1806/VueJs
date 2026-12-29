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
            travel:[],
            num : 342,
            total : null,
            a:0,
            b:0,
            lname:'',
            secCounter : 0,
            fruits : ["mango",'banana','apple','kiwi','litchi']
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
        },
        multiplier(m,event){
            this.total = this.num*m
            console.log(`total is updated to ${this.total}`)
            console.log(event)
        },
        submit(){
            console.log(this.a+this.b)
        },
        // secCountInc(){
        //     this.secCounter++
        //     if (this.secCounter == 12) {
        //         app.unmount()
        //     }
        // }
        removeFruit(){
            this.fruits.pop()
            // console.log(this.fruits)
        }
    },
    computed:{
        //a computed getter
        //computed peroperty are cached => only changed when "dependency" changed
        isEmpty(){
            return this.fruits.length == 0 ? true : false
        }
    },

    //WATCHERS
    watch: {
        //should match property name in data
        //only watch whatever is defined in data
    fruits: {
        handler(newValue, oldValue) {
            console.log('Fruits changed')
            console.log(newValue)
        },
        deep: true
    }
},
    created(){
        console.log('Created')
    },
    mounted(){
        // console.log("mounted")
        // setInterval(() => {
        //     this.secCountInc()
        // },1000)
    },
    updated(){
        console.log('updated')
    },
    unmounted(){
        console.log('unmounted')
    }
}


//application instance
const app = Vue.createApp(options)    //To make a app with vue


//view model instance of component
const vm = app.mount('#app')

console.log(vm.appName)