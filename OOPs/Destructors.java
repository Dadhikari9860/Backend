public class Destructors{
    public static void main(String args[]){
        // System.out.println("hello world");
        Fish f1= new Fish();

        f1.eat();
        f1.breathe();
        f1.swim();
    }
}


//base class
class Animal{
    String color;
    void eat(){
        System.out.println("eats");
    }

    void breathe(){
        System.out.println("breathes");
    }
}


//derived class
class Fish extends Animal{
    int fins;
    void swim(){
        System.out.println("swim in water");
    }
}