package com.example.Manufacturing.demo.config;

import com.example.Manufacturing.demo.entity.Menu;
import com.example.Manufacturing.demo.repository.MenuRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class MenuSeeder implements CommandLineRunner {

    private final MenuRepository menuRepository;

    public MenuSeeder(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    @Override
    public void run(String... args) {
        if (menuRepository.count() > 0) {
            return;
        }

        Menu security = save("Security", null, 1);
        Menu securityTransaction = save("Transaction", security, 1);
        save("Creation of User", securityTransaction, 1);
        save("Portal Admin", securityTransaction, 2);
        save("Change Login Password", securityTransaction, 3);
        save("Reset Login Password", securityTransaction, 4);
        save("Creation of Roles", securityTransaction, 5);

        Menu store = save("Store", null, 2);

        Menu storeMaster = save("Master", store, 1);
        save("Depo Master", storeMaster, 1);

        Menu storeTransaction = save("Transaction", store, 2);
        save("Indent Entry", storeTransaction, 1);

        Menu storeReport = save("Report", store, 3);
        save("Depo Wise GRN Register", storeReport, 1);
    }

    private Menu save(String name, Menu parent, int order) {
        Menu menu = new Menu();
        menu.setName(name);
        menu.setParent(parent);
        menu.setSortOrder(order);
        return menuRepository.save(menu);
    }
}
