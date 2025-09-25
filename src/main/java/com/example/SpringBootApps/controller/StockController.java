package com.example.SpringBootApps.controller;

import com.example.SpringBootApps.model.Stock;
import com.example.SpringBootApps.repository.StockRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/stocks")

@CrossOrigin(origins="*")
public class StockController {
    private final StockRepository repo;

    public StockController(StockRepository repo){this.repo=repo;}

    @GetMapping
    public List<Stock> getAll(){return repo.findAll();}

    @PostMapping
    public Stock addStock(@RequestBody Stock s){return repo.save(s);}

    @PutMapping("/{id}")
    public Stock updateStock(@PathVariable String id, @RequestBody Stock s){
        Stock stock=repo.findById(id).orElseThrow();
        stock.setName(s.getName());
        stock.setQuantity(s.getQuantity());
        stock.setCategory(s.getCategory());
        return repo.save(stock);
    }

    @DeleteMapping("/{id}")
    public void deleteStock(@PathVariable String id){repo.deleteById(id);}
}
