public class MulInheritance{
    public static void main(String args[]){

        Bear b=new Bear();
        b.eatGrass();
        b.eatMeat();
    }
}

interface Carnivores{
    void eatMeat();
}

interface Herbivores{
    void eatGrass();
}

class Bear implements Carnivores,Herbivores{
    public void eatGrass(){
        System.out.println("eat grass");
    }

    public void eatMeat(){
        System.out.println("eat meat");
    }
}