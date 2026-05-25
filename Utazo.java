public class Utazo {
    private String nev;
    private String varos;
    private String datum;
    private String indulas;

    public Utazo(String[] tomb) {
        this.nev = tomb[0];
        this.varos = tomb[1];
        this.datum = tomb[2];
        this.indulas = tomb[3];
    }

    public String getNev() {
        return nev;
    }

    public void setNev(String nev) {
        this.nev = nev;
    }

    public String getVaros() {
        return varos;
    }

    public void setVaros(String varos) {
        this.varos = varos;
    }

    public String getDatum() {
        return datum;
    }

    public void setDatum(String datum) {
        this.datum = datum;
    }

    public String getIndulas() {
        return indulas;
    }

    public void setIndulas(String indulas) {
        this.indulas = indulas;
    }
}
