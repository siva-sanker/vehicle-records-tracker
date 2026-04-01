from django.db import models

class Document(models.Model):
  class DocType(models.TextChoices):
    INSURANCE = 'insurance', 'Insurance'
    RC = 'rc', 'Registration Certificate'
    POLLUTION = 'pollution', 'Pollution Certificate'
    LICENSE = 'license', 'Driving License'
    PERMIT = 'permit', 'Permit'
  vehicle=models.ForeignKey('vehicles.Vehicle',on_delete=models.CASCADE)
  doc_type = models.CharField(max_length=50, choices=DocType.choices)
  expiry_date=models.DateField()
  reminder_days_before=models.IntegerField(default=7)
  last_notified_at=models.DateField(null=True,blank=True)

  def __str__(self):
    return f"{self.vehicle} - {self.get_doc_type_display()}"

class ServiceRecord(models.Model):
  class Servicetype(models.TextChoices):
    OIL_CHANGE = 'oil_change', 'Oil Change'
    REPAIR = 'repair', 'Repair'
    INSURANCE = 'insurance', 'Insurance'
    GENERAL = 'general_service', 'General Service'
    PAID = 'paid_service', 'Paid Service'
    FREE= 'free_service', 'Free Service'
  vehicle=models.ForeignKey('vehicles.Vehicle',on_delete=models.CASCADE)
  service_date=models.DateField(blank=True,null=True)
  odo_reading_before=models.IntegerField(blank=True,null=True)
  odo_reading_after=models.IntegerField(blank=True,null=True)
  service_type=models.CharField(blank=True,choices=Servicetype.choices,max_length=50)
  cost=models.FloatField(blank=True,null=True)
  notes=models.CharField(max_length=255,blank=True,null=True)
  next_service_date=models.DateField(blank=True,null=True)

  def __str__(self):
    return f"{self.vehicle} - {self.get_service_type_display()}"
