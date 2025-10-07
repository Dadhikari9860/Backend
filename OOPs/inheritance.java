public class inheritance{
    public static void main(String args[]){
Dog dobby=new Dog();
dobby.eat();
dobby.color="red";
dobby.legs=4;
System.out.println(dobby.legs);

    }
}

class Animal{
    String color;
    void eat(){
        System.out.println("eat");
    }
 void breathe(){
        System.out.println("breathes");
    }

}

class Mammals extends Animal{
    void walks(){
        System.out.println("walks");
    }
}

class Fish extends Animal{
    void swim(){
        System.out.println("swim");
    }
}