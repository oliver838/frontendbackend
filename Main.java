import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Scanner;
import java.util.TreeMap;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {

    public Integer konvert(String ido) {
        return Integer.valueOf(ido.replace(":",""));
    }

    public String visszaKonvert(Integer ido) {
        if (String.valueOf(ido).length() > 3) {
            return String.valueOf(ido);
        }else {
            return "0"+String.valueOf(ido);
        }
    }

    public static void main(String[] args) {

        ArrayList<Utazo> utazok = new ArrayList<>();
        ArrayList<Utazo> szegedi = new ArrayList<>();

        try {
            Scanner beolvas = new Scanner(new File("utazok.csv"));
            while (beolvas.hasNextLine()) {
                utazok.add(new Utazo(beolvas.nextLine().strip().split(";")));
            }
        } catch (FileNotFoundException e) {
            throw new RuntimeException(e);
        }

        TreeMap<String, Integer> varosok = new TreeMap<>();
        TreeMap<String, Integer> honapok = new TreeMap<>();
        TreeMap<String, Integer> nevek = new TreeMap<>();
        TreeMap<String, Integer> napok = new TreeMap<>();
        String legkorabbi = utazok.get(0).getIndulas();
        int delelott = 0;
        for (int i = 0; i < utazok.size(); i++) {
            if (!varosok.containsKey(utazok.get(i).getVaros())) {
                varosok.put(utazok.get(i).getVaros(), 1);
            }else {
                varosok.put(utazok.get(i).getVaros(), varosok.get(utazok.get(i).getVaros())+1);
            }
            if (utazok.get(i).getIndulas().compareTo(legkorabbi) < 0) {
                legkorabbi = utazok.get(i).getIndulas();
            }
            if (Integer.parseInt(utazok.get(i).getIndulas().split(":")[0]) < 12) {
                delelott += 1;
            }
            String honap = utazok.get(i).getDatum().split("\\.")[0];
            if (!honapok.containsKey(honap)) {
                honapok.put(honap, 1);
            }else {
                honapok.put(honap, honapok.get(honap)+1);
            }
            String nev = utazok.get(i).getNev().split(" ")[0];
            if (!nevek.containsKey(nev)) {
                nevek.put(nev, 1);
            }else {
                nevek.put(nev, nevek.get(nev)+1);
            }
            String nap = utazok.get(i).getDatum();
            if (!napok.containsKey(nap)) {
                napok.put(nap, 1);
            }else {
                napok.put(nap, napok.get(nap)+1);
            }
            if (utazok.get(i).getVaros().equals("Szeged")) {
                szegedi.add(utazok.get(i));
            }
        }
        System.out.println("0) Összesen "+ utazok.size()+ "utazó adata beolvasva");
        System.out.println(varosok.size());
        int veletlen = (int) Math.round(Math.floor(Math.random()* varosok.size()));
        String varos = (String) varosok.keySet().toArray()[veletlen];
        int hanyEmber = varosok.get(varos);
        System.out.println("Véletlen: "+  varos);
        System.out.println(hanyEmber);
        System.out.println(legkorabbi);
        System.out.println(delelott);
        for (var i: honapok.keySet()) {
            System.out.println(i+" : "+honapok.get(i));
        }
        for (var i: nevek.keySet()) {
            if (nevek.get(i) > 1) {
                System.out.print(i+" ");
            }
        }
        for (var i: napok.keySet()) {
            if (napok.get(i) > 2) {
                System.out.print(napok.get(i)+"("+i+") ");
            }
        }
        try {
            FileWriter kiiras = new FileWriter("szeged.txt");
            for (var i: szegedi) {
                kiiras.write(i.getNev()+"\n");
            }
            kiiras.close();
        }catch (IOException e) {
            throw new RuntimeException(e);
        }
    }
}