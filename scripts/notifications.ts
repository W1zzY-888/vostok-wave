import { deliverNotifications } from "../src/lib/telegram";
import { db } from "../src/lib/db";
deliverNotifications().finally(() => db.$disconnect());
