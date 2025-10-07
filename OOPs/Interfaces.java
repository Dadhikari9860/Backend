public class Interfaces{
    public static void main(String args[]){
        Queen q=new Queen();
        q.move();

    }
}


interface ChessPlayer{
    void move();

}

class Queen implements ChessPlayer{
    public void move(){
        System.out.println("Up, down, left,right, diagonal");
    }
}


class Rook implements ChessPlayer{
    public void move(){
        System.out.println("Up, down, left,right");
    }
}

class King implements ChessPlayer{
    public void move(){
        System.out.println("Up, down, left,right and diagonal by 1 step");
    }
}