from .models import bus,seat
from django.db.models.signals import post_save
from django.dispatch import receiver 

@receiver(post_save,sender = bus)
def create_seats_for_bus(sender,instance,created,**kwargs):
    if created:
        for i in range(1,instance.no_of_seat +1):
            seat.objects.create(bus=instance,seat_number = f'S{i}')