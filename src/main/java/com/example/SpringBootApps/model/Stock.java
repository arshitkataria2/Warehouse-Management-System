package com.example.SpringBootApps.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection="Stock-db")
public class Stock {
    @Id
    private String id;
    private String name;
    private int quantity;
    private String category;

    public Stock() {}
    public Stock(String name, int quantity, String category){
        this.name=name;
        this.quantity=quantity;
        this.category=category;
    }

    public String getId(){return id;}
    public String getName(){return name;}
    public int getQuantity(){return quantity;}
    public String getCategory(){return category;}

    public void setName(String name){this.name=name;}
    public void setQuantity(int quantity){this.quantity=quantity;}
    public void setCategory(String category){this.category=category;}
}
