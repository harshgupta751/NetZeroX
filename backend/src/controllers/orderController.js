const prisma = require('../config/database');
const emailService = require('../services/emailService');

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { project: true } } },
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    let total = 0;
    cart.items.forEach(item => {
      total += item.project.pricePerTon * item.quantity;
    });

    const order = await prisma.order.create({
      data: {
        userId,
        total,
        status: 'completed',
        paymentStatus: 'paid',
      },
    });

    for (const item of cart.items) {
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          projectId: item.projectId,
          quantity: item.quantity,
          price: item.project.pricePerTon,
        },
      });
    }

    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    const user = await prisma.user.findUnique({ where: { id: userId } });
    await emailService.sendOrderConfirmation(user.email, { id: order.id, total });

    res.status(201).json({ message: 'Order created successfully', order });
  } catch (error) {
    console.error('Create Order Error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

// Get User Orders
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        items: { include: { project: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ orders });
  } catch (error) {
    console.error('Get Orders Error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// Get Single Order
exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await prisma.order.findFirst({
      where: { id, userId },
      include: {
        items: { include: { project: true } },
      },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Get Order Error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
};
