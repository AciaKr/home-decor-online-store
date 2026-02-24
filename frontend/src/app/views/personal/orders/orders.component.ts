import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";

import {AuthService} from "../../../core/auth/auth.service";
import {OrderService} from "../../../shared/services/order.service";
import {OrderType} from "../../../../types/order.type";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {OrderStatusUtils} from "../../../shared/utils/order-status.utils";


@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {

  orders: OrderType[] = [];

  constructor(private authService: AuthService,
              private orderService: OrderService,
              private router: Router) {
  }

  ngOnInit(): void {
    if (this.authService.getIsLoggedIn()) {
      this.orderService.getOrders()
        .subscribe((data: OrderType[] | DefaultResponseType): void => {
          if ((data as DefaultResponseType).error !== undefined) {
            throw new Error((data as DefaultResponseType).message);
          }

          this.orders = (data as OrderType[]).map((order: OrderType): OrderType => {
            const status: { name: string; color: string } = OrderStatusUtils.getStatusAndColor(order.status);
            order.statusRus = status.name;
            order.color = status.color;

            return order as OrderType;
          });
        })
    }
  }
}
