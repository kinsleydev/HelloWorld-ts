export { HelloWorldMainLauncherClass };

class HelloWorldMainLauncherClass {
    public constructor (foo: number) {
        this.foo = foo;
    }

    private foo: number = 0;

    public songRefrain() {
        for(let i = 0; i < this.foo; i++)
            console.log("Hello World");
        let pippo = 0;
        while (pippo < this.foo) {
            console.log("Hello World")
            pippo++
        }
    }

    public main(args: String[]) {
        console.log("Hello World Programmer Start");
        const tizio: HelloWorldMainLauncherClass = new HelloWorldMainLauncherClass(2);
        tizio.songRefrain();
        console.log("Program Finished!");
        tizio.falseMethod();
    }

    /**
     * If I may introduce a bug, the compiler will manage it for me
     * Ensuring both security and portability
     * Then I'll write my code once, and run it everywhere!
     * With Static and Strong typing, will let my programs be type safe!
     */

    public falseMethod() {
        const metal: boolean = false;
        if(metal == false) {
            const joeyDeCaio: String|any = null;
            joeyDeCaio.length;
        }
    }
}