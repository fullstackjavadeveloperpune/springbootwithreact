package com.fullstack.service;

import com.fullstack.entity.Employee;

import java.util.List;

public interface IEmployeeService {

    Employee save(Employee employee);

    List<Employee> findAll();
}
