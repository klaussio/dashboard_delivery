export const ORDER_STATUS = {
  pending: 'pending',
  preparing: 'preparing',
  in_transit: 'in_transit',
  delivered: 'delivered',
};

export const STATUS_LABELS = {
  [ORDER_STATUS.pending]: 'Pendente',
  [ORDER_STATUS.preparing]: 'Em preparo',
  [ORDER_STATUS.in_transit]: 'Em rota',
  [ORDER_STATUS.delivered]: 'Entregue',
};

export const STATUS_ORDER = [
  ORDER_STATUS.pending,
  ORDER_STATUS.preparing,
  ORDER_STATUS.in_transit,
  ORDER_STATUS.delivered,
];

export const POLL_INTERVAL_MS = 8000;

export const PAGE_SIZE = 8;
