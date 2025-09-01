from django.contrib import admin
from .models import bus,seat,booking

# Register your models here.

class busAdmin(admin.ModelAdmin):
    list_display = ('bus_name','number','origin','destination')

class seatAdmin(admin.ModelAdmin):
    list_display = ('bus','seat_number','is_booked')

class bookingAdmin(admin.ModelAdmin):
    list_display = ('user','bus','seat','booking_time')

admin.site.register(bus,busAdmin)
admin.site.register(seat,seatAdmin)
admin.site.register(booking,bookingAdmin)