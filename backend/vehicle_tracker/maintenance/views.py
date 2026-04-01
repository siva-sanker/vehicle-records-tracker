# servicerecords/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import ServiceRecord
from .serializers import ServiceRecordSerializer
from vehicles.models import Vehicle

def get_vehicle(vehicle_id, user):
  try:
    return Vehicle.objects.get(id=vehicle_id, user=user)
  except Vehicle.DoesNotExist:
    return None
  
class ServiceRecordListCreateView(APIView):
  permission_classes = [permissions.IsAuthenticated]

  def get(self, request):
      records = ServiceRecord.objects.filter(vehicle__user=request.user)
      serializer = ServiceRecordSerializer(records, many=True)
      return Response(serializer.data)

  def post(self, request):
      vehicle_id = request.data.get('vehicle')

      vehicle = get_vehicle(vehicle_id, request.user)
      if not vehicle:
          return Response({"error": "Invalid vehicle"}, status=400)

      serializer = ServiceRecordSerializer(data=request.data)
      if serializer.is_valid():
          serializer.save(vehicle=vehicle)
          return Response(serializer.data, status=201)
      return Response(serializer.errors, status=400)
  
class ServiceRecordDetailView(APIView):
  permission_classes = [permissions.IsAuthenticated]

  def get_object(self, pk, user):
      try:
          return ServiceRecord.objects.get(pk=pk, vehicle__user=user)
      except ServiceRecord.DoesNotExist:
          return None
  
  def get(self, request, pk):
    record = self.get_object(pk, request.user)
    if not record:
        return Response({"error": "Record not found"}, status=404)

    serializer = ServiceRecordSerializer(record)
    return Response(serializer.data)
  
  def put(self, request, pk):
    record = self.get_object(pk, request.user)
    if not record:
        return Response({"error": "Record not found"}, status=404)

    serializer = ServiceRecordSerializer(record, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)
  
  def delete(self, request, pk):
    record = self.get_object(pk, request.user)
    if not record:
        return Response({"error": "Record not found"}, status=404)

    record.delete()
    return Response({"message": "Record deleted successfully"}, status=204)