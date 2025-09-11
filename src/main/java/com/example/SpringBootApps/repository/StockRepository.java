package com.example.SpringBootApps.repository;

import com.example.SpringBootApps.model.Stock;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface StockRepository extends MongoRepository<Stock, String> {}
